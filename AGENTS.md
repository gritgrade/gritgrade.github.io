# AGENTS.md

This file explains how the agent should work on the GRITGRADE hub.

## The project

GRITGRADE is a static site: `index.html` (+ `preview.html`, a near-identical copy for quick link checks) listing welding consumables and gear as **buckets** (product families) with concrete buying criteria. Each bucket is one row / card with a title, why it matters, a checklist of concrete buying criteria, and Buy links (Amazon, McMaster-Carr, Harbor Freight, MSC, Home Depot / Lowe's where relevant). No checkout, no tracking, no login.

## The one rule

**Only change a link if you have verified the destination in a live browser tab.** If a link's destination cannot be verified, mark it `DEAD` instead of guessing a replacement URL. Never invent a URL.

## Agent workflow (the loop)

For every change, do this loop:

1. **Read the current hub** (`index.html` in the browser) and the target pages you propose to link to. Confirm what each page actually sells (size, spec, format, length).
2. **Decide** whether the bucket is in a good state for a shop buyer: title correct, criteria concrete, Buy links pointing at the right products, prices sane.
3. **Apply** the change in the browser — edit the file through the web UI.
4. **Verify**: reload the page and check the edited row renders, the link is correct, and the price/coupon shown matches the target page.
5. **Report**: what changed, what you verified, and what is still open (dead links, missing pages, prices to recheck).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The live hub. Edit this. |
| `preview.html` | A copy of `index.html` used to check links before they go live. Keep in sync. |
| `logo.webp`, `logo-small.webp` | Wordmark art for the hub header / social preview. |
| `gritgrade.svg`, `gritgrade-icon.svg` | Vector wordmark / icon. |
| `gritgrade-192.png`, `gritgrade-512.png`, `gritgrade-android.png` | PWA icons referenced by `manifest.webmanifest`. |
| `manifest.webmanifest` | PWA manifest (name, icons). |
| `compare.mjs` | A tiny Node script to diff two JSON dumps of links (live vs likely). Not part of the site. |

## Repo housekeeping

- Keep the two HTML files in sync. If you change one, apply the same change to the other and verify both.
- Do not add frameworks, build steps, or server-side code. The site is static.
- Do not add analytics, tracking pixels, or third-party scripts.
- Do not invent product URLs, prices, or specs.

## Bucket rules (what makes a good bucket)

- **One concrete product family per bucket.** Title names the size/spec (e.g. “ER70S-6 0.030 in, 2 lb spool”), not a vague category.
- **Criteria are checkable.** Each criterion is a fact a buyer can verify on the product page: size, spec, quantity, format, length, duty cycle, material.
- **Prices are current.** When a price is shown, it must match the target page at the time of the edit. If the target page shows a different price, update it or remove it.
- **Buy links are direct.** Prefer the product page itself, not a search-results page.
- **Dead links are marked, not removed silently.** If a product is gone, mark the link `DEAD` and note the replacement you checked (or that none was found).

## Link-checking rules

- Amazon links: verify the ASIN page loads and the title matches the bucket. Note the format (e.g. “2 lb spool”, “10 lb spool”, “5 lb box”).
- McMaster-Carr links: verify the part number / catalog page loads.
- Harbor Freight links: verify the item page loads and the price matches.
- MSC links: verify the product page loads.
- Home Depot / Lowe's links: verify the product page loads and the store/price is sane.
- If a link redirects to a search page or a generic category, it is not verified — mark it `DEAD` or replace it with a verified product page.

## Prices, coupons and the orange price chip

- Prices on the hub use the orange `.price` chip: `data-price` for the numeric value, text like `≈ $24.99` or `≈ $24.99 (was $29.99)`.
- Prices must be verified against the live product page. Do not copy a price from a search result.
- A coupon is only shown if it is visible on the product page at the time of the check (e.g. “Save 10% with coupon”). Record the coupon in the report.
- If a price is no longer verifiable, remove the price chip rather than leaving a stale price.

## Verifying a fix (the loop, step 4)

After any edit, reload the hub and check:

1. The edited bucket renders with its title, criteria and Buy links.
2. The price chip (if any) matches the target page.
3. The Buy link opens the correct product page (spot-check at least one per edited bucket).
4. `preview.html` shows the same change.

If any check fails, fix it before reporting.

## Reporting

End each session with a short report:

- What you changed (bucket, link, price).
- What you verified (page loaded, title matched, price matched).
- What is still open (dead links, unverified prices, missing products).
- The hub URL you checked (local file path or live URL).

## Current open items (Dec 2026)

- The hub has 34 buckets and 107 Buy links. The goal is every link verified live.
- Amazon ASINs that have changed or gone dead need a verified replacement or a `DEAD` mark.
- Prices should be rechecked periodically — Amazon prices move.
- Coupon checks: when a product page shows a coupon, note it; do not assume a coupon is still active.
