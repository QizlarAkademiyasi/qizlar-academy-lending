# Lending Girls Dashboard (Next.js)

Bu loyiha `Next.js App Router` ga ko'chirilgan. Mavjud React Router ilova `src/legacy` va `src/legacy-pages` ichida ishlaydi.

## Ishga tushirish

```bash
npm install
npm run dev
```

App default holatda `http://localhost:3000` da ochiladi.

## Build

```bash
npm run build
npm run start
```

## SEO konfiguratsiyasi

- Global metadata: `src/app/layout.tsx`
- Robots: `src/app/robots.ts`
- Sitemap: `src/app/sitemap.ts`
- Canonical URL uchun env: `NEXT_PUBLIC_SITE_URL`

## Environment variablelar

Brauzer same-origin orqali `/api/v1` ga uradi. Backend manzili faqat serverda (`API_UPSTREAM`) saqlanadi.

- `NEXT_PUBLIC_API_BASE_URL` — default `/api/v1`
- `NEXT_PUBLIC_UPLOAD_URL`
- `NEXT_PUBLIC_IMAGE_URL`
- `NEXT_PUBLIC_SITE_URL`
- `API_UPSTREAM` — Cloudflare Pages Function reverse proxy origin. `back.qizlarakademiyasi.uz` sertifikati expired (Cloudflare 526), shuning uchun hozir `https://api.qizlarakademiyasi.uz`.

Orqaga moslik: `REACT_APP_*` ham o‘qiladi.

## Cloudflare Pages

`main` ga push qilganda **Cloudflare Git integratsiyasi** build qiladi (`npm ci --legacy-peer-deps && npm run build:cf`, chiqish: `out`) va deploy qiladi.

GitHub Actions (`.github/workflows/deploy-cloudflare.yml`) faqat buildni CI da tekshiradi.

`functions/` uchun alohida `functions/tsconfig.json` (target `ES2022`) — aks holda Pages Functions root `tsconfig.json` (`es5`) tufayli yiqiladi.

## GitHub push

Clone lokal manbadan olingani uchun `origin` remotingizni GitHub URL ga almashtiring:

```bash
git remote set-url origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```
