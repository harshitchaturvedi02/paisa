# Paisa — full local-first PWA

A dependency-free, mobile-first personal finance tracker with AMOLED styling.

## Run on Mac

1. Extract the ZIP.
2. Open Terminal in this folder.
3. Run `python3 -m http.server 8080`.
4. Open `http://localhost:8080` in Safari or Chrome.

No Node.js or Xcode is required. For iPhone installation, host this folder on an HTTPS static host (Netlify, Vercel, GitHub Pages), open the HTTPS URL in Safari, then Share → Add to Home Screen.

## Features
- Home overview: total account balance, current-month income/expenses.
- Vertically swipeable credit-card stack; add/edit/remove cards; last four digits only; outstanding amount, due date, paid/unpaid status.
- Activity list with search and type filters; tap a transaction to edit/delete.
- Income and expense entries; Activity only shows expenses and income; transfers are not part of the interface.
- Insights with category doughnut and period filters.
- Manage bank/cash account names and categories. When adding an expense, choose the bank account or credit card it was paid from; the source selector shows names, not balances. Credit-card expenses increase that card’s outstanding amount and mark it Unpaid.
- JSON backup/restore and CSV transaction import/export.
- Local browser storage and basic offline app-shell caching.

## Important limitations
- Data stays in this browser on this device. It does not sync to another device. Export backups regularly.
- This app does not connect to banks, UPI apps, SMS, email, card networks or payment apps. iOS PWAs cannot monitor other apps or read bank alerts without an explicit supported handoff. Import statements/receipts manually for now.
- Never enter a full card number, CVV, PIN, password or OTP. Only store the last four digits.
- The card payment status is a manually maintained tracker, not a verified bank payment status.
- Sample transactions/cards/accounts are included. Use Settings → Reset all app data to start fresh.


## Updated UI build (v3)
This build removes the Home add-transaction card, removes Transfers from Activity, removes budgets and the account balance-entry field. The central + button opens the expense form. Accounts are labels selectable in the Paid from field alongside credit cards. If an older screen remains visible, stop the server, extract this build into a new folder, restart it, then hard-refresh the browser.

## Visual refinement v4
- Removed the separate Insights destination and moved the spending doughnut, period selector, and monthly cash-flow summary into Activity beneath its heading.
- Replaced the large filter pills with compact dot-led filters.
- Rebuilt the bottom navigation as a balanced four-slot layout (Home, Activity, Add, Settings) with a smaller integrated add action.
- Refined shared page margins, header sizing, card spacing, modal fields, account rows, and credit-card spacing.
- Updated the service-worker cache to v4 so existing installs can refresh the new interface.

## v4 UI refinement
- Removed the top-right Settings shortcut; Settings remains in the bottom navigation.
- Kept Insights out of navigation and placed the spending breakdown chart in Activity under its heading.
- Removed the monthly income / expenses / net cash-flow strip from Activity.
- Reworked the Expense / Income selector into two equal-width choices and removed the transaction Notes field.
- Standardized form-control heights and spacing.
- Changed credit-card payment status and card colour to selectable pills.
- Changed Account type to selectable Credit / Cash / Account pills.
- Refined the bottom navigation, add button, card spacing, and Activity filter spacing.


## v5 UI update
- Paid from is now a compact set of coloured source pills for bank accounts, credit cards, and Cash (with a cash symbol).
- The same source choices are available for both Expense and Income.
- Account management no longer asks for an account type or offers Cash as an account; Cash is a standalone payment source.
- Bank accounts can be assigned Violet, Blue, or Green colours.
- Credit-card colour choices use lighter, cleaner swatches without boxed tiles.


## v6 transaction and colour update
- Expense retains Merchant / description, Category, and Paid from.
- Income now uses Source instead of Merchant / description, removes Category, and labels the destination selector Credit to.
- Income destinations include bank accounts and Cash only; credit cards are hidden.
- Card and account colours are now six circular swatches (Violet, Blue, Green, Amber, Rose, Cyan) without rectangular colour tiles or labels.
- Updated offline cache version to v6.


## v7 updates
- Balance visibility uses a conventional eye / eye-off control.
- Home includes a separate cash-on-hand card; total balance covers bank accounts only and excludes cash.
- Cash income and expense transactions update only the cash balance; existing cash transactions are migrated into the cash total.


## v8 UI updates
- Home places the compact cash-on-hand card beside the total balance card; the swipe hint text is removed and the cash add control is a minimal ghost plus icon.
- Income and spent arrows are reversed: income points down, spending points up.
- Activity adds a Cash filter pill next to All / Expenses / Income that layers on top of the selected type filter.
- Settings shows Credit cards, Accounts and Categories as three shortcut cards in one row.
- Service-worker cache updated to v14.


## v9 expense labels and month view
- Expenses can carry an optional Label, created by typing a new one or picking an existing one in the transaction form.
- Labels show as a small tag on each labelled transaction in Activity.
- Activity has a month navigator (previous / next arrows around the month label); the transaction list, spending doughnut and period totals follow the selected month.
- Expense labels used in the selected month appear as filter pills after Cash; tapping one groups all expenses with that label. Labels from other months do not appear, so a November label is absent in December but returns when November is selected again.
- Labels are included in CSV export/import and JSON backups.

## v10 share payments from UPI apps (Android PWA)
- The web app manifest declares an Android Web Share Target, so after installing Paisa (Add to Home screen / Install app) the Android share sheet lists Paisa.
- Share a UPI payment SMS, receipt or notification text from a UPI app (or any app) to Paisa. The text is parsed for amount, paid/received direction, merchant/counterparty, date (if present), and UPI reference number, then the expense (or income for received/credited messages) is added automatically using today's date as fallback and Paisa opens Activity at that transaction's month.
- UPI reference numbers are stored on the transaction to prevent sharing the same payment twice; sharing a duplicate shows "This UPI payment is already added".
- The UPI reference is kept in JSON backups and CSV export/import (`upiRef` column).

## v11 iOS clipboard paste and Shortcuts share sheet
- iOS Safari does not support Web Share Target, so Paisa cannot register itself in the iOS share sheet. Two iOS-friendly options are now built in:
- **Paste UPI payment (works in the installed Home Screen app):** copy the payment message from a UPI app or SMS, open Add transaction and tap the cyan "Paste UPI payment" pill (or paste the message into any field of the Add form). Paisa reads the clipboard (iOS asks once for paste permission), parses amount, direction, merchant, date and UPI reference, and autofills the form for review. Needs the app served over HTTPS (or localhost).
- **Shortcuts share sheet (opens in Safari):** create a Shortcut with "Receive Share Sheet input", "URL Encode Shortcut Input" and "Open URLs" set to `https://YOUR-HOST/index.html#text=[URL Encoded Text]`, then enable "Show in Share Sheet" for Text. Sharing into it opens the website (Safari) and adds the expense automatically (same behaviour as Android sharing). Because iOS keeps Safari and Home Screen web app storage separate, use either Safari or the installed app consistently.
- **To get the shared data into the installed PWA (not the website):** on iOS a Shortcut cannot open a Home Screen web app ("Open URLs" always opens Safari; "Open App" cannot target a home-screen PWA), and building a native wrapper would need a developer/App Store account. Instead, copy the UPI message in the UPI app, then in the installed Paisa PWA open Add transaction and either tap the cyan "Paste UPI payment" pill (reads the clipboard) or paste the message into any input of the Add form — the form parses it and prefills amount, direction, merchant, date and UPI reference. The transaction is then stored in the PWA's own storage.
- The shared text travels in the URL fragment, so it is not sent to the server. A true share extension would require a native wrapper.
- The `#text=` fragment (and the Android `?text=` query) is consumed and removed from the address bar once read.

## v12 income arrow direction in Activity
- Income transactions in Activity now all use the inward-pointing ↙ arrow on a soft green icon tile, instead of the outward ↗ arrow (including Salary and Income entries, refunds, and cash income). This matches the reversed income indicator on Home.
- Service-worker cache updated to v17.

## v13 auto-add shared payments
- Sharing a payment (Android share sheet or iOS Shortcut) now adds the transaction immediately instead of opening the Add form: amount, direction (expense/income), merchant, date, UPI reference, category and source account are filled automatically, then Paisa opens Activity at that transaction's month.
- Category is inferred from the payment text (Food, Transport, Shopping, Bills, Healthcare, Entertainment, Investment, otherwise Other). The source account is matched from the account name mentioned in the text, defaulting to the first bank account (or Cash if no bank accounts exist).
- Shares with no readable amount still open the prefilled Add form; duplicate UPI references and immediate repeat shares are rejected.
- The confirmation toast has an Undo action that removes the auto-added transaction.
- Service-worker cache updated to v18.

## v14 Settings export / import arrows
- Export and Import/Restore arrows in Settings now match their direction: Export backup (JSON) and Export transactions (CSV) use the outward ↑ arrow, while Restore backup (JSON) and Import transactions (CSV) use the inward ↓ arrow.
- Service-worker cache updated to v19.

## v15 iPhone floating dock
- The bottom dock is now a floating frosted-glass capsule with rounded 30px corners, 1px translucent border, blur/saturation backdrop, soft shadow and an inset highlight. It is inset 14px from the screen edges and sits 10px above the iPhone home-indicator safe area (`env(safe-area-inset-bottom)`).
- Dock items have balanced spacing in a four-column grid, 76×54px tap targets, a soft violet pill and glow for the active tab, and crisp inline SVG line icons (home, activity, settings) replacing the old glyphs.
- The centre add button is a circular 54px violet orb with a gradient, subtle ring, glow and raised position; it uses a crisp SVG plus.
- App content gets extra bottom padding so nothing hides behind the floating dock, and the toast sits above the dock with safe-area awareness.
- Service-worker cache updated to v20.

## v16 AMOLED black theme
- Canvas, page gutters and app shell are now true black; panels, summary tiles, settings cards and form fields use near-black surfaces with faint charcoal hairlines and inset top highlights instead of purple-grey fills.
- Total balance keeps a subtle violet corner glow; the cash card keeps its green identity on a darker black-green surface. Credit cards are black-dominant with only a faint colour wash, muted colour borders and matching orb rings.
- Activity overview, search, month controls, expense labels, cash/label filters and transaction rows are darkened while keeping semantic accents (violet, green, red, amber, cyan).
- Modals and sheets use a black blurred scrim and black sheet; type switch, inputs, source pills, choice pills, toast and dock are darkened to match.
- Service-worker cache updated to v21.

## v17 security and performance hardening
- **Content Security Policy & referrer:** `index.html` now ships a restrictive CSP (`default-src 'self'`; network only to self; objects, frames, base URLs and form submissions blocked; inline script/style allowed because the app is a single self-contained file) and `Referrer-Policy: no-referrer`.
- **Data validation:** all data loaded from local storage and from JSON backups passes through `normalizeData()`. Transaction/card/account/category arrays are size-capped, types/statuses/colours are whitelisted, amounts and balances are clamped, IDs must match `[A-Za-z0-9_-]{1,64}` (invalid or duplicate IDs are regenerated), text fields are trimmed/length-limited, and a missing cash balance is still derived for older backups. Malformed backups are rejected without touching current data.
- **Input checks:** transaction, credit-card, account and category forms validate and normalise amounts, names, last 4 digits, dates, colours and statuses before saving. CSV import validates dates, types and amounts row by row and clamps fields.
- **XSS hardening:** all user-provided text is escaped before it is inserted into the page; inline handler IDs now go through `safeId()` as an extra layer. Tested by importing HTML/script payloads in every field (transactions, labels, categories, accounts, cards) — none executed or created elements, and everything rendered as literal text.
- **Faster UI:** Activity and insights render lazily only when visible (no double render, no hidden work when saving from Home); visit Activity again without changes and nothing re-renders. Search is debounced (~120 ms), label filter chips are reused when the label set has not changed, and transaction rows use a single delegated click handler. Long transaction rows use `content-visibility: auto`, buttons/rows disable double-tap delay with `touch-action: manipulation`, the dock uses a lighter blur on a promoted layer, and animations respect `prefers-reduced-motion`.
- **Offline cache:** `sw.js` now only caches successful same-origin GET responses, keeps network-first behaviour, and falls back to the cached app shell when offline.
- Service-worker cache updated to v22.

## v18 rename to Paisa
- The app is now named **Paisa** (one word, five letters): page title, header logo (`Pai` + violet `sa`), meta description, Settings heading/footer, confirmation dialogs, manifest `name`/`short_name`, README and export filenames (`paisa-backup-YYYY-MM-DD.json`, `paisa-transactions-YYYY-MM-DD.csv`) are updated.
- The internal localStorage key remains `pocketspend-full-v1` on purpose so existing saved data on installed devices keeps working after the update — no re-import or migration is needed.
- Service-worker cache is now `paisa-static-v23`; activation removes older `paisa-static-*` caches and legacy `pocketspend-static-*` caches.
- Icons, share target, security hardening and all features are unchanged.

## v19 share parser robustness (iOS Shortcuts)
- iOS Shortcuts share-sheet flow now handles **double URL-encoded** shared text (Paisa decodes one extra layer when the incoming text still contains percent escapes).
- Amount parsing additionally recognises UPI deep links (`am=` / `amount=` query parameters), bare amounts after "paid/sent/transferred/spent/debited/credited/received", "payment ..." amounts, and standalone amount lines (for screenshot OCR text where the rupee symbol is dropped).
- UPI links also extract payee name from `pn=` (or VPA from `pa=`) so merchant/category detection works.
- URL-encoded payee names are decoded safely; all shared text remains escaped on render and passes through existing validation.
- When the amount is missing, the Add form now shows a small **Shared text received** box with the decoded text (escaped, max 500 chars) so you can see exactly what the shortcut passed.
- Service-worker cache bumped to `paisa-static-v25`.

## v20 BHIM / OCR share text fixes
- Parses OCR-styled amounts after verbs with a colon, e.g. `Paid :38.00` (BHIM share text where `₹` was lost), without grabbing dates or times.
- Extracts payee from **Banking Name / Beneficiary Name / Payee Name / Receiver Name** fields before generic "To UPI ID" text (e.g. `Palak General store` instead of `UPI`).
- Date parser accepts ordinal day suffixes and 2-digit years: `24th Dec 26` → `2026-12-24`.
- Adds `general store`, `kirana` and `provision` to the Food category keywords.
- Share source selection now detects card payments: when the text mentions a card/UPI credit card and matches a saved card's bank (e.g. `SBI RUPAY CREDIT CARD` → SBI Card), the transaction is applied to that card's outstanding instead of the first bank account. Income still never selects a card.
- Service-worker cache bumped to `paisa-static-v26`.

## v20.1 cache-busting update fix
- Service worker now fetches network requests with `cache:'no-store'` and pre-caches core files with `cache:'no-store'` requests, so GitHub Pages' 10-minute HTTP cache cannot keep serving an older app after a deploy. Network-first behaviour and offline cache fallback are unchanged.
- Settings now shows `· v20` next to the privacy line so the loaded version is easy to verify.
- Service-worker cache bumped to `paisa-static-v27`.

## v21 colon-amount fallback + copy shared text
- Normalises hidden OCR characters (zero-width/bidi/soft-hyphen/BOM), non-breaking/thin spaces and full-width colons before parsing shared text.
- Adds a fallback for OCR-mangled amounts written as `Paid :38.00` (decimal number after a colon that is not a time) when the normal verb-based amount match does not fire.
- The **Shared text received** box now shows up to 2000 characters and includes a **Copy shared text** button so the exact incoming shortcut text can be copied and shared for troubleshooting.
- Settings version label updated to `· v21`; service-worker cache bumped to `paisa-static-v28`.

## v22 generic decimal amount fallback
- Strips additional bidi/format control characters from shared text.
- If no amount was matched by currency, verb, colon-decimal or bare-line patterns, scans for any standalone decimal number with two paise digits (e.g. `38.00`), skipping numbers inside dates, times and references. This catches OCR text where the label or colon around the amount is mangled.
- Settings version label is now `· v22`; service-worker cache bumped to `paisa-static-v29`.
- If no amount is present at all (for example a share that only says "Paid to Zomato via UPI"), Paisa still opens the Add form prefilled with a toast asking for the amount.
