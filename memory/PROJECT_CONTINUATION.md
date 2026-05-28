# Najmat Al Rebat — Session Continuation (save point)

**Last updated:** 2026-05-28  
**Workspace:** `/Volumes/Development/Developer/clients/najmat-al-rebat`  
**Purpose:** Pitch + deliverable prep for Najmat Al Rebat (Sharjah UAE) — Moroccan bath / cosmetics / salon supplies. **Not** a production WooCommerce site yet; this repo is catalog data + static **Growth Prototype** demo.

---

## Client & job context

### Original job post (Arabic)
> مطلوب موظف بدوام جزئي لبرمجة متجر بيع أون لاين مع اضافة المنتجات علي المتجر وكذلك اضافة المنتجات علي جوجل مرشينت براتب وعمولة

**Translation:** Part-time role — build online store, add products to store + **Google Merchant**, **salary + commission**.

### What they actually want (positioning)
- **Sell:** Google-driven sales system (owned store + GMC feeds), not “website development”
- **Do NOT lead with:** Growth System page, Merchant Center jargon, WooCommerce name (unless they ask)
- **Lead with:** Their own store, Google visibility, WhatsApp + COD, salon wholesale (EN/AR)

### Online research summary
| Fact | Detail |
|------|--------|
| Business | Najmat Al Rebat — Sharjah, UAE |
| Physical | Mubarak Center Shop 28; also Al Aroba St listing |
| Phones | +971 56 962 1811, +971 55 504 1324 |
| Email | najmatalrebatuae@gmail.com |
| Channels today | **UAEShops** (2 shops: ID **3225** cosmetics, **3640** emirates/broader catalog), **Noon** (mentioned in listings, weak branded search) |
| Private label | **Active Max** on core Moroccan SKUs |
| B2B | Salons, wholesale, GCC (Oman etc. in listing titles) |
| Missing | Own domain store, structured GMC, real Google Shopping presence |
| Listing quality | Many placeholder prices (AED 1–10), phone-in-title SEO |

**UAEShops refs:** See `memory/reference_uaeshops_stores.md`

---

## Pricing strategy (agreed direction)

### Do NOT rely on commission alone early
- Much revenue is WhatsApp / salon / Noon — hard to attribute
- **Main income:** part-time salary + catalog onboarding batches + optional ads mgmt
- **Commission:** 3–5% on **owned store / tracked WhatsApp** only (not Noon)

### Recommended “cheapest yes” offer
| Item | Suggested |
|------|-----------|
| Setup | **0 AED** |
| Monthly (part-time) | **800–1,200 AED** (~10h/month, in contract) |
| First products | **30–50 SKUs** included (Moroccan/salon — shop 3225 scope, NOT full grocery catalog) |
| Extra products | **75–125 AED per 25 products** |
| Commission | **3–5%** on store/WhatsApp orders from new channel |
| Term | **6 months minimum** |
| Ads (month 2+) | Client pays Google; you charge **500–1,000 AED/mo** to manage |

### Automation economics
- User will use **AI/scripts** for catalog — don’t sell manual data entry hours
- Pitch: “system that syncs products to store and Google,” not “I upload each SKU”
- WooCommerce + feed plugin = delivery vehicle; AI pipeline → WC import/API

---

## Tech decisions

| Layer | Choice |
|-------|--------|
| Pitch demo | Static HTML in `demo/` (bilingual EN/AR, RTL) |
| Production (after yes) | **WooCommerce + Astra** + CTX Feed / Google Listings for GMC |
| From scratch | **No** for this client — unless building own multi-tenant SaaS |
| Catalog | Living sync (not one-time dump); GMC needs ongoing price/stock |
| UI | **In your control** on own store; Google Shopping card layout is not |

### WooCommerce import
- `data/woocommerce-import.csv` — 8 products, Unsplash demo images
- Regenerate: `python3 tools/generate-woocommerce-csv.py`

### Google feeds (for you, not shown in demo UI)
- `data/product-feed-en.csv`
- `data/product-feed-ar.csv`

---

## Repo structure

```
najmat-al-rebat/
├── data/
│   ├── products.json              # 8 bilingual SKUs (source of truth for demo)
│   ├── product-feed-en.csv
│   ├── product-feed-ar.csv
│   └── woocommerce-import.csv
├── demo/
│   ├── index.html                 # Homepage
│   ├── shop.html
│   ├── product.html?slug=...
│   ├── growth.html                # DELETED — too technical for client
│   ├── css/main.css               # Moroccan Premium theme
│   ├── js/catalog.js
│   └── serve.sh                   # Run from project root
├── memory/
│   ├── PROJECT_CONTINUATION.md    # THIS FILE
│   ├── pitch-demo-talktrack.md
│   └── reference_uaeshops_stores.md
└── tools/generate-woocommerce-csv.py
```

---

## Demo — how to run & preview

```bash
cd /Volumes/Development/Developer/clients/najmat-al-rebat
./demo/serve.sh
```

**URLs:**
- Home: http://localhost:8080/demo/
- Shop: http://localhost:8080/demo/shop.html
- Product example: http://localhost:8080/demo/product.html?slug=moroccan-black-soap-olive-oil

**Must use local server** — `file://` won’t load `products.json`.

**Hard refresh after CSS/JS changes:** `Cmd+Shift+R`

---

## Demo features (current)

- **Moroccan Premium** UI: emerald/gold/clay, patterns, luxe cards
- **EN/AR toggle** (localStorage `nar-lang`), RTL for Arabic
- **Pages:** Home, Shop, Product detail (Growth System page removed)
- **Home:** hero, featured products, value cards, testimonial marquee, compare table
- **Quick view** modal on product cards (Shop + Featured) — **only opens on button click**
- **Scroll reveal** animations (`.reveal-on-scroll` + IntersectionObserver)
- **WhatsApp CTAs** — placeholder number in `demo/js/catalog.js`:

```js
const WHATSAPP_NUMBER = "971500000000";  // REPLACE with client real number
```

---

## Bugs fixed (2026-05-28)

### Quick view blocked entire page on load
- **Cause:** `.quick-view { display: grid }` overrode HTML `hidden` attribute
- **Fix:** Default `display: none`; show only with `.quick-view.is-open`
- **JS:** Uses `classList` + `aria-hidden`, not `modal.hidden` alone
- **Verify:** Homepage shows hero + featured; modal only after "Quick view" click

---

## Pitch flow (5 min) — see `memory/pitch-demo-talktrack.md`

1. Homepage — their store look
2. Shop — toggle عربي
3. One product — retail + wholesale + WhatsApp
4. One sentence on Google (no CSV on screen unless asked)
5. Commercial: salary + commission + 6 months

---

## UI direction chosen

**Moroccan Premium** (implemented). Alternatives discussed: Luxury Minimal, Modern Conversion.

**Wow effects added (WooCommerce-replicable):**
- Section dividers (geometric dots)
- Quick view modal
- Testimonial marquee
- Scroll reveal animations

**Inspiration refs:** morocconatural.com, marrakechglow.com, Astra beauty templates.

---

## Explicitly NOT done yet

- [ ] Live WooCommerce / Local WP install
- [ ] Real client images (uaeshops URLs available in reference doc)
- [ ] Real prices from client (demo uses sensible AED from products.json)
- [ ] Live Google Merchant Center account
- [ ] Full catalog scrape (hundreds of SKUs across 2 uaeshops shops)
- [ ] Replace WhatsApp placeholder
- [ ] Arabic offer message sent to client
- [ ] Git commit (user did not request)

---

## Next steps (pick up here)

1. **Replace** `WHATSAPP_NUMBER` in `demo/js/catalog.js`
2. **Optional:** Import `woocommerce-import.csv` into Local WP + Astra for stronger pitch
3. **Send** Arabic WhatsApp pitch (salary + commission template from conversation)
4. **On yes:** Phase 1 = shop 3225 Moroccan/salon SKUs only; automate uaeshops → JSON → WC → GMC feed
5. **Optional polish:** scroll animations already done; could add real product photos from uaeshops image URL pattern

---

## Key files to edit

| Task | File |
|------|------|
| Products/catalog | `data/products.json` |
| Regenerate WC CSV | `tools/generate-woocommerce-csv.py` |
| Demo logic/strings | `demo/js/catalog.js` |
| Demo styling | `demo/css/main.css` |
| Pitch script | `memory/pitch-demo-talktrack.md` |
| UAEShops scrape notes | `memory/reference_uaeshops_stores.md` |

---

## For fresh Cursor session

**Start prompt suggestion:**

> Continue Najmat Al Rebat project. Read `memory/PROJECT_CONTINUATION.md` first. We have a static pitch demo in `demo/` and WooCommerce/GMC data in `data/`. Client job is part-time store + Google Merchant + salary/commission. Last fix: quick-view modal no longer blocks homepage.
