# NTS Computers Frontend

React + Vite storefront and account UI mapped to the NTS Computers backend API (`../docs/API_INTEGRATION.md`).

## Setup

```bash
cp .env.example .env      # fill VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
npm install
npm run dev              # http://localhost:3000
```

The dev server proxies `/api` to `http://localhost:5000` (override with `VITE_API_PROXY`), so run the backend with `npm run dev` in the parent folder first. Set `VITE_API_URL` to point at a deployed API instead.

## Branding

`public/nts-computers.png` (copied from the NTS Computers image) is used as:
- the site favicon / apple-touch icon (`index.html`),
- the header, footer and hero logo,
- the brand mark in the email templates (`src/email/templates.js`), used for header image and avatar-style branding on site emails.

## Routes mapped to the API

| Route | API |
| - | - |
| `/` | `GET /api/categories`, `GET /api/products` |
| `/products`, `/products/:id` | `GET /api/products`, `GET /api/products/:id` |
| `/enquiry` | `POST /api/enquiries` |
| `/login`, `/register` | Supabase Auth |
| `/account` | `GET /api/me` |
| `/cart`, `/checkout` | `POST /api/orders/checkout` |
| `/payment/callback` | `GET /api/payments/verify/:reference` |
| `/orders`, `/orders/:id` | `GET /api/orders`, `GET /api/orders/:id`, cancel |
| `/invoices`, `/invoices/:id` | `GET /api/invoices`, `GET /api/invoices/:id` |
| `/vendor` | vendor portal endpoints |
| `/investor` | `GET /api/investor/overview` |
| `/admin` | enquiries + admin sales (role-gated) |

Only the Supabase anon key is used here; the service-role key, Paystack secret and other server secrets stay in the backend `.env`.
