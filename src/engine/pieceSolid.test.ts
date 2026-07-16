import { describe, it, expect } from 'vitest';
import { generateGeometry } from './geometry';
import { buildPieceSolid } from './pieceSolid';
import { GRAMMAR, STOCK } from '../data/config';
import type { DesignParams, JointSystem, Vec3 } from './types';

const vSub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const vDot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const vLen = (a: Vec3) => Math.hypot(a[0], a[1], a[2]);

const base: DesignParams = {
  footprintM2: 15,
  riseM: 2.3,
  strutSpacingM: 0.55,
  apertureDeg: 90,
  jointSystem: 'hub',
  speciesId: 'clematis',
  year: 0,
};

/** In-plane extent of a ring: top corner to bottom corner on one face. */
const extentOf = (ring: Vec3[]) => vLen(vSub(ring[0], ring[3]));

describe('pieceSolid: every sheet piece is its own CNC-cut solid (no universal extrusions)', () => {
  for (const jointSystem of ['hub', 'lamella'] as JointSystem[]) {
    it(`${jointSystem}: rings live in the sheet plane, ends sit on the joint planes, profiles are true`, () => {
      const g = generateGeometry({ ...base, jointSystem });
      const memberById = new Map(g.members.map((m) => [m.id, m]));
      let checked = 0;
      let cambered = 0;
      for (const piece of g.pieces.filter((pc) => pc.stock === 'sheet')) {
        const segs = piece.memberIds.map((id) => memberById.get(id)!);
        const solid = buildPieceSolid(piece, segs);
        expect(solid, piece.id).not.toBeNull();
        checked++;

        // The solid is a flat piece: every ring corner sits exactly half the
        // sheet thickness off the piece plane.
        const n = piece.plane!.normal;
        const thM =
          (piece.kind === 'lamella' ? STOCK.lamella.thicknessMm : STOCK.blank.thicknessMm) / 1000;
        for (const ring of solid!.rings) {
          for (const c of ring) {
            expect(
              Math.abs(vDot(vSub(c, piece.plane!.origin), n)),
              piece.id,
            ).toBeCloseTo(thM / 2, 4);
          }
        }

        // End rings coincide with the SAME joint cut planes the prism model
        // resolved — curved solid and joint model agree at the joints.
        const startCut = segs[0].endCuts.start;
        const endCut = segs[segs.length - 1].endCuts.end;
        for (const c of solid!.rings[0]) {
          expect(Math.abs(vDot(vSub(c, startCut.point), startCut.normal))).toBeLessThan(1e-6);
        }
        for (const c of solid!.rings[solid!.rings.length - 1]) {
          expect(Math.abs(vDot(vSub(c, endCut.point), endCut.normal))).toBeLessThan(1e-6);
        }

        // Depth profile: lamellas are moment-shaped (full depth reached,
        // never outside [endDepth, depth]); blanks are constant bands.
        const interior = solid!.rings.slice(1, -1);
        if (interior.length >= 2) {
          const extents = interior.map(extentOf);
          if (piece.kind === 'lamella') {
            const midD = STOCK.lamella.depthMm / 1000;
            const endD = STOCK.lamella.endDepthMm / 1000;
            expect(Math.max(...extents)).toBeGreaterThan(midD * 0.95);
            for (const e of extents) {
              expect(e).toBeLessThanOrEqual(midD + 1e-3);
              expect(e).toBeGreaterThanOrEqual(endD - 1e-3);
            }
          } else {
            for (const e of extents) {
              expect(e).toBeCloseTo(piece.depthM, 3);
            }
          }
        }

        // Camber recorded for the BOM, genuinely present, and the profile's
        // band (depth + camber) always fits the sheet width — the REAL cap.
        expect(piece.camberM!).toBeGreaterThanOrEqual(0);
        expect(piece.depthM + piece.camberM!).toBeLessThanOrEqual(GRAMMAR.sheet.widthM - 0.05);
        if (piece.camberM! > 1e-4) cambered++;
      }
      expect(checked).toBeGreaterThan(0);
      // The shell is curved, so MOST pieces genuinely curve — if they all
      // came out straight the "universal extrusion" bug is back.
      expect(cambered).toBeGreaterThan(checked * 0.5);
    });
  }

});

describe('the rings are FAIRED, not faceted: arcMid is a real surface waypoint', () => {
  for (const jointSystem of ['hub', 'lamella'] as JointSystem[]) {
    it(`${jointSystem}: every eave/crown ring member bows OUTWARD off its chord`, () => {
      const g = generateGeometry({ ...base, jointSystem });
      const rings = g.members.filter((m) => m.type === 'eave' || m.type === 'crown');
      expect(rings.length).toBeGreaterThan(0);

      // Radial distance from the Y axis — the rings loop about it.
      const radial = (p: Vec3) => Math.hypot(p[0], p[2]);
      let bowed = 0;
      for (const m of rings) {
        for (const c of m.arcMid) expect(Number.isFinite(c)).toBe(true);

        const chordMid: Vec3 = [
          (m.start[0] + m.end[0]) / 2,
          (m.start[1] + m.end[1]) / 2,
          (m.start[2] + m.end[2]) / 2,
        ];
        // A chord cuts its arc, so the TRUE surface point mid-bay must sit
        // at least as far out as the chord midpoint. If arcMid ever fell on
        // the chord we'd be back to straight facets with a kink per node.
        expect(radial(m.arcMid)).toBeGreaterThanOrEqual(radial(chordMid) - 1e-9);
        if (vLen(vSub(m.arcMid, chordMid)) > 1e-4) bowed++;
      }
      // The shell is curved: the rings must genuinely bow, not just tie.
      expect(bowed).toBeGreaterThan(rings.length * 0.5);
    });
  }
});
