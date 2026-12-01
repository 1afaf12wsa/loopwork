# Site design review, 1 Dec 2026

Pages: index.html, books.html, terms.html. Rendered locally with headless Chrome at 1440 wide and 390 wide (phone, 2x), plus a 720 wide check that stands in for 200% zoom. Done with the `design:design-critique` and `design:accessibility-review` skills, after the Black Friday week offer came off.

## Black Friday week removed

- index.html and books.html: the rose promo bar, the deal banner, the two card lines, the `$149` / `60%` / `60/40` / "21+ sales" / "9 sales" spans, the "math this week" note and the FAQ aside. The 50/50 and $199 text that was waiting behind `.bw-after` now shows on its own.
- The head script that set `html.bw-over`, `promo.js` (deleted) and its script tags.
- styles.css: `.promo-bar`, `.deal-promo`, `.deal-banner`, `.bw-only`, `.bw-after`, `.was`.
- script.js: the earnings calculator no longer has a Black Week branch. It uses 50/50 and $199, then $290 from 1 January 2027.
- terms and regulamin: section 7 (the offer) is gone, sections 8 to 14 are now 7 to 13, and the cross references (section 9 to 8, punkt 9 to 8) are updated. "Last updated" is now 1 December 2026. These pages are built by `tools/legal_pages.py`, so the source was changed there too.
- llms.txt: the offer sentence.
- The link preview image (og-card-2.jpg) never mentioned the offer. It was left alone.

The offer now reads the same everywhere: pay nothing upfront and split 50/50, or pay a one-time $199 a book if you start by 31 December 2026 ($290 from 1 January 2027). The terms and the deal note still say the $199 is "for your first 3 books". That condition was already there before Black Friday and was left as it is.

## Design critique

**Overall:** with the promo gone, the first screen says one thing at one price, and it reads calm and hand-made. The real covers, the real bookcase, Bridget's review right under the hero and the launch numbers do the work. There were no broken layouts and no console errors. The problems were small layout and form details, mostly on phones.

### Usability

| Finding | Severity | Recommendation |
|---|---|---|
| Phones and tablets (900px and under): the header "Get a free chapter" button sat right after the logo, with an empty gap on the right, not at the right edge. The nav links are hidden at that width, and the button relied on their `margin-left: auto`. | 🟡 Moderate | **Fixed.** `margin-left: auto` on the header button at 900px and under. |
| The handle and email fields use 15px text. iPhone Safari zooms the page in on any field under 16px, so tapping the hero form zoomed and shifted the page. | 🟡 Moderate | **Fixed.** 16px at 900px and under. |
| The phone launch card broke the headline as "2,102 views, 6 / sales". | 🟢 Minor | **Fixed.** It now breaks after the comma: "2,102 views," / "6 sales". |
| The deal section ends with four grey notes in a row. The price deadline ($199 until 31 Dec, then $290) is the last of them. | 🟢 Minor | Not changed. It reads fine with the promo gone. If it ever feels buried, the deadline line could move up next to the $199 price. |
| The numbers band ("3 per 1,000", "5 on day one") repeats the hero card's launch numbers. | 🟢 Minor | Not changed. It's a content choice, and the 28 Nov review already flagged it. |

### Visual hierarchy

- **What draws the eye first:** the headline, then the covers and the launch card. That's the right order.
- **Reading flow:** hero, review, facts, band, shelf, how it works, a real book, deal, earnings, what you get, fit, FAQ, form. It's a clear story, and a CTA comes after the deal and after the calculator.
- **Emphasis:** the "Best pick" 50/50 column is the strongest element in the deal, as intended. With the struck-through $199 gone, the $199 price no longer competes with it.

### Consistency

| Element | Issue | Recommendation |
|---|---|---|
| Form fields | The field borders used the same hairline colour as the card dividers, so the inputs looked like flat white boxes, faint on the sand form band. | **Fixed.** Fields get their own darker edge (below). |
| CTAs | "Get a free chapter" is the same everywhere (header, hero, deal, earnings, books, final form). | Good. Keep it. |

### What works well

- No em or en dashes anywhere. There's one h1 per page and a clean heading order. Every image has alt text.
- No horizontal scroll at 390, 720 or 1440.
- Focus is visible on everything: buttons (plum ring), fields (rose ring), links and FAQ summaries (browser ring). The shelf books open on focus.
- Earnings copy stays encouraging and built on the real numbers (6 buyers from 2,102 views).

## Accessibility audit (WCAG 2.1 AA)

**Issues found:** 3 | **Critical:** 0 | **Major:** 1 | **Minor:** 2

| # | Issue | WCAG | Severity | Status |
|---|---|---|---|---|
| 1 | Input and select borders were `#e6d8d6`: 1.39:1 on white, 1.08:1 on the sand band. Field edges need 3:1. | 1.4.11 Non-text contrast | 🟡 Major | **Fixed.** Borders are now `#8f7b89`: 3.92:1 on white, 3.41:1 on cream, 3.05:1 on sand. |
| 2 | No way to skip the logo and 6 nav links. A keyboard user tabbed 8 times before reaching the hero form. | 2.4.1 Bypass blocks | 🟢 Minor | **Fixed.** A "Skip to content" link (Polish on regulamin) appears on the first Tab, on all 7 pages. `<main>` got `id="main"` (index already had `id="top"`). |
| 3 | Shelf book foil text ("Your book", gold on cream at 2.68:1), and the 4.47:1 text inside the hidden open-book page. | 1.4.3 | 🟢 Minor | Not changed. It's decorative text painted on the book, and the real label sits beside it in readable contrast. |

Checked and passing: text contrast (body `#6e5d69` on cream 5.33:1, on sand 4.76:1; footer links 6.2:1 and up). Every field has a label. No empty links or buttons. Tab order follows the page. No unexpected changes on focus. The form errors are worded and announced (`role="status"`). Layout holds at 200% zoom. Phone tap targets are 44px tall for buttons and FAQ rows. The only small targets are inline text links inside sentences, which WCAG allows.

Not tested: real screen readers (VoiceOver, NVDA).

## Check after the fixes

Re-rendered at 1440 and 390: no console errors or warnings on index, books or terms. No horizontal overflow. The skip link is the first Tab stop. The phone header button sits at the right edge. The launch card wraps cleanly.
