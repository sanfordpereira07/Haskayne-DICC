# Triangle Family Perks — proposed concept mockup

Interactive iPhone mockup of a **proposed** feature inside the Triangle Rewards app
(business case competition). Not an existing Canadian Tire product; all customer data is fictional.

## Open it

- **No install:** open `dist/index.html` in any modern browser (single self-contained file).
- **Develop:** `npm install && npm run dev` · **Rebuild the single file:** `npm run build`

## Presentation controls (outside the phone)

| Control | What it does |
|---|---|
| 1–5 step buttons, ‹ › | Jump straight to any of the five screens |
| Single phone / Journey overview | One phone, or all five side by side (click a phone to open it full size) |
| Restart | Resets the whole demo (screen, reward choice, dashboard) |
| Hide controls | Removes the control bar, captions **and the in-phone demo button** for clean screenshots |
| Swatches | Light grey / white / dark stage background |

Keyboard: `← →` or `1`–`5` switch screens · `J` journey · `R` restart · `H` hide/show controls · `Esc` show controls.
When controls are hidden, move the cursor to the bottom-right corner for a "Show controls" button.

The "Proposed concept" label stays visible outside the phone in every mode (text collapses to a pill when controls are hidden), so crop it out of screenshots as needed.

## Demo flow

1. **Home** → *Activate Family Perks*
2. **Enrollment** → pick a tier (default $200 → $15) → *Get Started*
3. **My Family Perks** (2 of 3 months, 67%) → *Demo: advance to completed qualification*
4. **Reward unlocked** → choose Canadian Tire / Sport Chek / Mark's → *Select My Reward*
5. **Voucher** (real, scannable QR that encodes a harmless demo string) → *Find a Store*; cross-sell recommendations change with the chosen banner.

## Notes

- Banner logos (Triangle Rewards, Canadian Tire, Sport Chek, Mark's) are **simplified redrawn approximations** in `src/components/brand.jsx`. Swap in official brand assets before any external use.
- Typography uses the native iOS system font (SF Pro) where available, falling back to the bundled Inter.
- Reward tiers, copy and sample data live in `src/data.js`.
- No internal financial assumptions, interchange or budgets appear anywhere in the customer-facing UI.
