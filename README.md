# LUMINAGEN AI PRIVATE LIMITED

Official corporate website for **LUMINAGEN AI PRIVATE LIMITED** (`https://luminagenaipvtltd.com`).

## Registered Office
LUMINAGEN AI PRIVATE LIMITED  
PHASE 2 URBAN ESTATE, DUGRI ROAD, LUDHIANA, LUDHIANA, PUNJAB, INDIA – 141001.

## Technology Stack
- **Framework**: Next.js (App Router, Static Export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Static Production Build

```bash
npm run build
```

This generates the static website in the `out/` directory (`output: 'export'`, `images: { unoptimized: true }`). No Node.js runtime is required in production.

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

- `NEXT_PUBLIC_SITE_URL`: Canonical site URL (default: `https://luminagenaipvtltd.com`)
- `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`: External form-processing endpoint (e.g., Formspree or Web3Forms). If unset, the contact form displays a configuration notice and does not fake submissions.

## GitHub Actions & Hostinger Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds `out/` and deploys to Hostinger via FTP.

Configure the following **GitHub Repository Secrets**:
- `HOSTINGER_FTP_SERVER`
- `HOSTINGER_FTP_USERNAME`
- `HOSTINGER_FTP_PASSWORD`
- `HOSTINGER_TARGET_DIR` (e.g., `/public_html/`)
- `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` (optional)
