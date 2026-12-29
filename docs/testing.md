# Testing and measurement

Local verification on 29 December 2026 used Windows, Node 24.22.3, Chromium Headless Shell 161.0.8219.4 and a production Vite preview. The project targets Node 24. The machine's default Node 22.11 was too old for the installed Vite and Vitest versions.

## Reproduce

```sh
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run build
npx playwright install --only-shell chromium
npm run test:e2e
npm run benchmark
```

Use `--with-deps` when installing Chromium on a fresh Linux CI runner. The Playwright config uses loopback port 4183. It starts the built preview when needed. Close other Vite preview processes first. Use only test fixtures with traces, as browser automation captures DOM text. Coverage, traces, local output, credentials and dependencies stay outside Git.

## Verification record

| Check                            | Local result                                                                                                                               |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| ESLint and strict TypeScript     | Passed                                                                                                                                     |
| Vitest and React Testing Library | 81 passed across 4 files                                                                                                                   |
| V8 coverage                      | 91.92% statements, 89.25% branches, 88.37% functions, 93.27% lines                                                                         |
| Validation core                  | 98.60% line coverage                                                                                                                       |
| Production build                 | Passed. JS 262.26 kB, 83.69 kB gzip. CSS 26.58 kB, 7.38 kB gzip                                                                            |
| Chromium Playwright              | 16 passed in 14.7 s. No page errors, browser console errors, failing HTTP responses or external requests observed in the suite             |
| Responsive checks                | 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels. No page or results panel overflow in tested states                                     |
| Accessibility                    | Keyboard operation and dialog focus restoration tested. Automated axe scans passed on the tested entry, dark theme and mixed-results views |
| Export                           | Downloaded and read actual all, filtered and invalid CSV files. Confirmed BOM, record counts, leading zeros and protected formula cells    |

The unit suites exercise all assessment identifiers, multiple simultaneous issues, warnings, Unicode, raw and normalized fields, duplicate references, mixed line endings, 250,000-character malformed content and abort behavior. Component tests include an injected processing exception and clipboard denial. End-to-end coverage includes stale input, guide interaction, sample data, sorting, clipboard copy and paste, CSV, page navigation, a reload and large batch cancellation.

The selected CIN button briefly fell to 4.35:1 contrast during the theme transition. Text and background colors now switch together. A regression test checks the first frame in both directions. The axe scans still check the rendered themes.

Tailwind excludes `ai-chats/` from class detection. With only that exclusion applied, the production stylesheet returned to its pre-export size of 26,622 bytes from 28,478 bytes.

The [public Vercel site](https://cin-decode.vercel.app/) opened without a sign-in prompt. The built-in sample returned 6 valid formats, 2 invalid identifiers and 2 needing review across 10 rows. It also flagged 1 duplicate. Reloading the page cleared the sample.

Screenshots in [screenshots](screenshots/) were captured locally from Chromium with Playwright and inspected at desktop and mobile sizes. Only examples are shown. Viewport emulation cannot substitute for testing on physical phones, assistive technology or different engines. No manual screen-reader audit, Excel round-trip, Safari or Firefox test was performed. Automated accessibility checks alone cannot establish full WCAG conformance.

## Performance

The [benchmark](../scripts/benchmark.mjs) warms up on 2,000 rows and reports the median of five runs per size on an Intel Core i5-1335U. Each five-row block mixes two ordinary CINs, an LLPIN, a review CIN and a missing-hyphen candidate. Repeated lines exercise duplicate detection. Times include cooperative yields. CSV is measured independently, without filesystem writes. Fixture creation is outside the timed region.

| Source rows | Batch validation (ms) | CSV serialization (ms) |
| ----------: | --------------------: | ---------------------: |
|           1 |                 0.072 |                  0.059 |
|         100 |                 0.395 |                  0.335 |
|       1,000 |                 4.329 |                  3.149 |
|      10,000 |                69.515 |                 46.597 |
|      50,000 |               317.701 |                204.267 |

Chromium used a separate 50,000-unique-CIN workload. A Ctrl+V paste populated the editor. After cancellation and retry, the interval from submit through the animation frame after the first results appeared was **478.2 ms** on the recorded run. This excludes paste, cancellation and export. Only 25 results were mounted. The test navigated to page two, then searched for and found original line 50,000. See [decisions](decisions.md) for the initial large-text failure. These observations are environment-specific.

## Personal demonstration checklist

- Load a mixed batch. Explain format validity, warnings, duplicates and the limits of MCA verification.
- Decode each CIN segment, including an 1863 year and a zero-padded registration number. Contrast the information available from an LLPIN.
- Inspect multiple issues, fix a dash and recheck. Show that an edit removes the previous results.
- Filter and export a selection. Explain formula precautions, text imports and local processing.
- Show the mobile layout, a large paste and cancellation. Open the pure validator and a regression test. Explain why the input and output have different page sizes.
