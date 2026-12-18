/**
 * Taklif (referral) havolasi: `https://[www.]qizlarakademiyasi.uz/i/<kod>`.
 *
 * Backend 2026-11-16 dan beri `referralLink` ni shu ko‘rinishda beradi
 * (girls-academy-backend `REFERRAL_BASE_URL`). Static export'da bu sahifa yo‘q edi — 404.
 *
 * Ilova o‘rnatilgan va havolani tizim ushlasa (Universal / App Links) bu sahifa
 * ochilmaydi. U quyidagi holatlarda ochiladi:
 *  - havola Telegram / Instagram kabi ilovalarning ichki brauzerida bosilgan
 *    (ular Universal / App Links'ni ishga tushirmaydi);
 *  - ilova o‘rnatilmagan.
 *
 * Sahifa ilovani custom scheme bilan ochadi: `qizlaracademy://i/<kod>`.
 * Production ilova (v2.0.2+) buni `AppDeepLinkParser.referralCodeFromUri` orqali
 * taniydi, kodni saqlaydi va login'dan keyin `POST /referral/use` yuboradi.
 *  - Android: `intent://` — ilova bo‘lsa ochiladi, bo‘lmasa Google Play.
 *  - iOS: custom scheme; ilova bo‘lmasa — App Store tugmasi.
 */

const ANDROID_PACKAGE = 'uz.globalmove.girls_academy';
const APP_STORE_URL = 'https://apps.apple.com/app/qizlar-akademiyasi/id6557054918';
const CUSTOM_SCHEME = 'qizlaracademy';

/** Mobil `ReferralUseService.normalizeCode` bilan bir xil qoida. */
const CODE_PATTERN = /^[A-Z0-9]{1,20}$/;

type PagesContext = {
  request: Request;
  params: { code?: string | string[] };
};

type Platform = 'android' | 'ios' | 'other';

function normalizeCode(raw: string | string[] | undefined): string | null {
  const parts = (Array.isArray(raw) ? raw : [raw ?? '']).filter((p) => p.length > 0);
  // Faqat `/i/<kod>` yoki `/i/<kod>/` — boshqa chuqurlik qabul qilinmaydi.
  if (parts.length !== 1) return null;
  let decoded: string;
  try {
    decoded = decodeURIComponent(parts[0]);
  } catch {
    return null;
  }
  const code = decoded.trim().toUpperCase();
  return CODE_PATTERN.test(code) ? code : null;
}

function detectPlatform(userAgent: string): Platform {
  if (/android/i.test(userAgent)) return 'android';
  if (/iphone|ipad|ipod/i.test(userAgent)) return 'ios';
  return 'other';
}

/** Play `referrer` — keyingi ilova versiyalari Install Referrer orqali o‘qishi uchun. */
function playStoreUrl(code: string): string {
  const referrer = `utm_source=referral&utm_medium=invite_link&ref=${code}`;
  return `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}&referrer=${encodeURIComponent(referrer)}`;
}

function androidIntentUrl(code: string): string {
  const fallback = encodeURIComponent(playStoreUrl(code));
  return `intent://i/${code}#Intent;scheme=${CUSTOM_SCHEME};package=${ANDROID_PACKAGE};S.browser_fallback_url=${fallback};end`;
}

function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function renderPage(code: string, platform: Platform): string {
  const openUrl = platform === 'android' ? androidIntentUrl(code) : `${CUSTOM_SCHEME}://i/${code}`;
  const playUrl = playStoreUrl(code);
  // `code` faqat [A-Z0-9] — HTML / JS ichida xavfsiz.
  const config = JSON.stringify({ platform, openUrl });

  const buttons = [
    platform !== 'other' &&
      `<a class="btn primary" href="${escapeAttr(openUrl)}">Ilovani ochish</a>`,
    platform !== 'ios' &&
      `<a class="btn secondary" href="${escapeAttr(playUrl)}">Google Play'dan yuklab olish</a>`,
    platform !== 'android' &&
      `<a class="btn secondary" href="${escapeAttr(APP_STORE_URL)}">App Store'dan yuklab olish</a>`,
  ]
    .filter(Boolean)
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Qizlar Akademiyasi — taklif</title>
<meta property="og:title" content="Qizlar Akademiyasi'ga taklif">
<meta property="og:description" content="Ilovani oching yoki yuklab oling va taklif bilan qo‘shiling.">
<link rel="icon" href="/logo_only.svg">
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100dvh; display: flex; align-items: center; justify-content: center;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: #fdf2f8; color: #1f2937; padding: 24px; }
  main { width: 100%; max-width: 380px; background: #fff; border-radius: 20px; padding: 32px 24px;
    text-align: center; box-shadow: 0 10px 30px rgba(190, 24, 93, 0.08); }
  img { width: 64px; height: 64px; }
  h1 { font-size: 20px; margin: 16px 0 8px; }
  p { font-size: 15px; line-height: 1.5; color: #4b5563; margin: 0 0 20px; }
  .code { display: inline-block; font-weight: 700; letter-spacing: 2px; background: #fce7f3;
    color: #9d174d; border-radius: 10px; padding: 6px 14px; margin-bottom: 20px; }
  a.btn { display: block; text-decoration: none; font-weight: 600; font-size: 15px; border-radius: 12px;
    padding: 14px 16px; margin-top: 10px; }
  a.primary { background: #db2777; color: #fff; }
  a.secondary { background: #f3f4f6; color: #111827; }
</style>
</head>
<body>
<main>
  <img src="/logo_only.svg" alt="Qizlar Akademiyasi">
  <h1>Sizni Qizlar Akademiyasi'ga taklif qilishdi</h1>
  <p>Ilovani oching va hisobingizga kiring — taklif avtomatik hisobga olinadi.</p>
  <div class="code">${code}</div>
  ${buttons}
</main>
<script>
(function () {
  var cfg = ${config};
  // Mobil qurilmada ilovaga darhol bir marta o‘tishga urinish.
  // Android: ilova yo‘q bo‘lsa intent o‘zi Google Play'ga o‘tadi.
  // iOS: ilova yo‘q bo‘lsa sahifada qoladi — App Store tugmasi bor.
  if (cfg.platform !== 'other') window.location.href = cfg.openUrl;
})();
</script>
</body>
</html>`;
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const code = normalizeCode(context.params.code);
  if (!code) {
    return Response.redirect(new URL('/', context.request.url).toString(), 302);
  }
  const platform = detectPlatform(context.request.headers.get('user-agent') ?? '');
  return new Response(renderPage(code, platform), {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
}
