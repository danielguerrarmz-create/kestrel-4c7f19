import { it } from 'vitest';
import { runEngine } from './engine';
import { ENVELOPE, DEFAULT_SPECIES_ID } from './data/config';

const P: any = {
  footprintM2: ENVELOPE.footprintM2.default,
  riseM: ENVELOPE.riseM.default,
  strutSpacingM: ENVELOPE.strutSpacingM.default,
  apertureDeg: ENVELOPE.apertureDeg.default,
  jointSystem: ENVELOPE.jointSystem,
  speciesId: DEFAULT_SPECIES_ID,
  year: 0,
};

it('probe', () => {
  console.log('PROBE_PARAMS', JSON.stringify(P));
  const o: any = runEngine(P);
  const g: any = o.geometry, n: any = o.nesting, pr: any = o.price;
  console.log('PROBE_PRICE_FIXED', pr.fixedTotalGBP);
  console.log('PROBE_PRICE_SUBTOTAL', pr.subtotalGBP.toFixed(2));
  console.log('PROBE_SHEETS', n.sheets.length);
  console.log('PROBE_STOCK lengthsNeeded', n.stockPlan.lengthsNeeded, 'pieceCount', n.stockPlan.pieceCount);
  console.log('PROBE_MEMBERS', g.members.length, 'nodes', g.nodes.length, 'pieces', g.pieces.length);
  console.log('PROBE_COMPONENTS_TOTAL', o.components.totalCount);
  console.log('PROBE_BOUNDS_SPACING', JSON.stringify(o.bounds.strutSpacingM));
  const camb = g.pieces.filter((x:any)=>x.stock==='sheet').map((x:any)=>x.camberM??0);
  if (camb.length) console.log('PROBE_CAMBER max', Math.max(...camb).toFixed(4), 'mean', (camb.reduce((a:number,b:number)=>a+b,0)/camb.length).toFixed(4));
  console.log('PROBE_SUBMILL', g.subMillableStrutCount ?? 'n/a');
});
