import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseEnv } from 'node:util';
import { presentation, presentationImages } from '../private/daniel-stowe/presentation.js';

const route = '/daniel-stowe';
const cookieName = '__Host-bower-daniel-stowe';
const sessionSeconds = 8 * 60 * 60;

function matches(value, expected) {
  const digest = (input) => createHash('sha256').update(input).digest();
  return timingSafeEqual(digest(value), digest(expected));
}

function sessionToken(password, expires) {
  const signature = createHmac('sha256', password)
    .update(`bower:daniel-stowe:${expires}`)
    .digest('base64url');
  return `${expires}.${signature}`;
}

function hasSession(req, password) {
  const token = (req.headers.cookie ?? '').split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${cookieName}=`))
    ?.slice(cookieName.length + 1);
  const expires = Number(token?.split('.')[0]);
  return Number.isSafeInteger(expires) && expires > Date.now()
    && matches(token, sessionToken(password, expires));
}

function page(content) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Daniel Stowe | Bower</title>
  <link rel="icon" href="/favicon.svg">
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: clamp(24px, 7vw, 96px); min-height: 100svh; display: grid;
      align-items: center; background: #f5f2e9; color: #27362a; font: 1rem/1.6 system-ui, sans-serif; }
    main { width: min(100%, 44rem); border-top: 1px solid #879482; padding-top: 1.25rem; }
    .brand { margin: 0; font-size: .8rem; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; }
    h1 { margin: .7em 0 .35em; font: 400 clamp(2.75rem, 8vw, 6rem)/.98 Georgia, serif; }
    form { width: min(100%, 22rem); margin-top: 2rem; display: grid; gap: .65rem; }
    input, button { font: inherit; border: 1px solid #576854; padding: .65rem .85rem; border-radius: 0; }
    input { background: #fffdf6; color: inherit; min-width: 0; }
    button { justify-self: start; background: #27362a; color: #fffdf6; cursor: pointer; }
    .error { color: #8a302a; margin: 0; }
  </style>
</head>
<body><main><p class="brand">Bower</p>${content}</main></body>
</html>`;
}

function passwordForm(error = '') {
  return page(`<h1>Daniel Stowe</h1>
    <p>Enter the password to view this private page.</p>
    <form method="post" action="${route}">
      <label for="password">Password</label>
      <input id="password" name="password" type="password" required>
      ${error}
      <button type="submit">Open page</button>
    </form>`);
}

async function capturePageview() {
  if (process.env.VERCEL_ENV !== 'production') return;

  try {
    // Use the site's existing public ingestion settings for this standalone page.
    const settings = parseEnv(await readFile(join(process.cwd(), '.env'), 'utf8'));
    const response = await fetch(new URL('/i/v0/e/', settings.VITE_POSTHOG_HOST), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: settings.VITE_POSTHOG_KEY,
        event: '$pageview',
        distinct_id: randomUUID(),
        properties: {
          route,
          path: route,
          $pathname: route,
          $current_url: `https://bowerbuild.org${route}`,
          $process_person_profile: false,
          $geoip_disable: true,
        },
      }),
      signal: AbortSignal.timeout(1000),
    });
    if (!response.ok) console.warn(`Daniel Stowe PostHog capture returned ${response.status}`);
  } catch {
    console.warn('Daniel Stowe PostHog capture failed');
  }
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");

  const password = process.env.DANIEL_STOWE_PASSWORD;
  if (!password) {
    res.statusCode = 503;
    return res.end(page('<h1>Daniel Stowe</h1><p>This page is temporarily unavailable.</p>'));
  }

  if (req.method === 'POST') {
    const submitted = typeof req.body === 'string'
      ? new URLSearchParams(req.body).get('password')
      : req.body?.password;
    if (typeof submitted !== 'string' || !matches(submitted, password)) {
      res.statusCode = 401;
      return res.end(passwordForm('<p class="error" role="alert">Incorrect password. Try again.</p>'));
    }

    const token = sessionToken(password, Date.now() + sessionSeconds * 1000);
    res.statusCode = 303;
    res.setHeader('Set-Cookie', `${cookieName}=${token}; Max-Age=${sessionSeconds}; Path=/; Secure; HttpOnly; SameSite=Lax`);
    res.setHeader('Location', route);
    return res.end();
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET, HEAD, POST');
    return res.end();
  }

  const authenticated = hasSession(req, password);
  const image = new URL(req.url ?? route, 'https://bowerbuild.org').searchParams.get('image');
  if (image !== null) {
    if (!authenticated || !presentationImages.has(image)) {
      res.statusCode = 404;
      return res.end();
    }
    res.setHeader('Content-Type', 'image/webp');
    if (req.method === 'HEAD') return res.end();
    return res.end(await readFile(join(process.cwd(), 'private', 'daniel-stowe', `${image}.webp`)));
  }

  if (!authenticated) return res.end(passwordForm());
  if (req.method === 'GET') await capturePageview();
  return res.end(presentation(route));
}
