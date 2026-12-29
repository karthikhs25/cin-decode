# CIN Decode

**Decode corporate identities in seconds.**

CIN Decode helps compliance teams clean columns of Indian Corporate Identity Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs). It checks a mixed list on the user's device, points back to the original spreadsheet lines and explains which fields can be read from each code.

**This tool validates identifier formats and decodes the information they contain. Company registration and current legal status must be verified through official MCA records.**

![CIN Decode with a line-numbered editor and interactive example](docs/screenshots/checker-desktop.png)

## Getting started

Use **Node.js 24** and npm. The repository includes `.nvmrc` and a lockfile. If your shell uses an older Node version, switch to 24 before running these commands.

```sh
git clone https://github.com/karthikhs25/cin-decode.git
cd cin-decode
npm ci
npm run dev
```

Use the local URL printed by Vite. Choose **Load sample data**, then **Check identifiers** or press Ctrl+Enter on Windows or Linux and Cmd+Enter on macOS. For spreadsheet input copy one column, one identifier per line. Multiple columns produce internal tabs that need correction.

## What you can do

- Inspect a CIN by hovering, focusing or tapping its six segments. See specific errors and unfamiliar references together.
- Review original line numbers, duplicates and leading zeros. Filter by outcome and entity, search across decoded fields, sort desktop columns and expand a row.
- Apply an explicit LLPIN correction. Editing clears old results and prevents stale exports.
- Copy one normalized identifier or all invalid identifiers. Export all results, every filtered match across pages, or every invalid identifier to UTF-8 CSV.
- Work with large batches in editable pages and cancel a check. The full batch is validated. The table shows 25 rows per page.
- Use the responsive stacked view, keyboard controls, light or dark theme and privacy and format dialogs.

![Results with expanded CIN, review and invalid examples](docs/screenshots/results-desktop.png)

<details>
<summary>Mobile screenshots at 390 px</summary>

<img src="docs/screenshots/checker-mobile.png" width="310" alt="Mobile checker and format guide">
<img src="docs/screenshots/results-mobile.png" width="310" alt="Mobile summary and expanded result">

</details>

## How to read a result

`L17110MH1973PLC019786` splits into six fields.

| Part     | Meaning                                |
| -------- | -------------------------------------- |
| `L`      | Listed as encoded. U means unlisted    |
| `17110`  | Five-digit industry code               |
| `MH`     | Registration jurisdiction, Maharashtra |
| `1973`   | Incorporation year                     |
| `PLC`    | Public Limited Company                 |
| `019786` | Six-digit registration number          |

`AAA-1234` is an LLPIN shape with three letters, one ASCII hyphen and four digits. An LLPIN contains no state or incorporation year. Look up the LLP in [MCA records](https://www.mca.gov.in/) for those details.

**Valid format** passes the supported checks. **Invalid** means at least one definite error. **Needs review** flags uncertain reference data or an unusually early year. Duplicates are subsequent occurrences after trimming and ASCII case normalization. Duplicate counts overlap the other categories.

The checker accepts historical industry `99999` and 1863, keeps PN and TZ office aliases, and recognizes both UR/UT, OR/OD and TG/TS. Future years and 0000 fail. A year before 1800 triggers review as a local heuristic. Unknown codes, including PLN, remain visible. See [validation rules](docs/validation-rules.md) and [research with source links](docs/research.md), including the [government survey manual](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24), [MCA LLP list](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) and [Gazette](https://egazette.gov.in/WriteReadData/2025/266466.pdf#page=56).

## Engineering

React 19, strict TypeScript, Vite and Tailwind CSS form the client. Lucide provides icons. Inter and IBM Plex Mono are bundled locally. Vitest, React Testing Library, Playwright, axe, ESLint and Prettier cover verification.

```text
.github/workflows/     GitHub Actions
ai-chats/              Reserved for genuine exported conversations
docs/                  Research, architecture, rules, testing and screenshots
e2e/                   Production browser tests
public/                Original logo and skyline SVGs
scripts/               Repeatable performance benchmark
src/
  components/          Checker, guide, dialogs, results and details
  core/                Pure validation and cooperative batch processing
  data/                Reference snapshot and sample data
  hooks/               Editable batches and result filters
  types/               Typed result, fields and issues
  utils/               CSV serialization and download
tests/                 Engine, export and React regression suites
```

A full input lives in memory. A React-independent engine constructs one result per nonblank line. A Map identifies repeat occurrences in a single pass. React derives summaries, filters and paginated views from the checked results. See [architecture](docs/architecture.md) and [decisions and defect history](docs/decisions.md).

## Commands

| Command                                        | Purpose                                                                    |
| ---------------------------------------------- | -------------------------------------------------------------------------- |
| `npm install` or `npm ci`                      | Install dependencies. Use ci for the committed versions                    |
| `npm run dev`                                  | Start Vite development                                                     |
| `npm run lint` and `npm run typecheck`         | Check code and types                                                       |
| `npm run test`                                 | Run unit and component tests once                                          |
| `npm run test:coverage`                        | Print coverage and write `coverage/index.html`                             |
| `npm run build`                                | Check types and produce `dist/`                                            |
| `npm run preview`                              | Serve the production build locally                                         |
| `npx playwright install --only-shell chromium` | Install the headless Chromium binary once                                  |
| `npm run test:e2e`                             | Test the production build. Build first and close any separate Vite preview |
| `npm run benchmark`                            | Run five measured passes at each input size                                |
| `npm run format` and `npm run format:check`    | Format files or verify formatting                                          |

The local run passed 81 unit and component tests. The 50,000-row mixed fixture took a median 318 ms for validation and 204 ms for CSV generation on a Windows Core i5-1335U. Device speed, browser, input and available memory affect performance. See [testing and measurements](docs/testing.md).

## Privacy and limits

The app does not transmit identifiers, put them in URLs or persist them to local storage. No analytics, account or registry API is required. The browser may restore a tab. Clipboard data and downloads survive **Clear all**. Clipboard buttons require permission and a secure context such as HTTPS or localhost. Manual paste remains available.

Unrecognized codes require review. This is an independent utility with a partial reference table. It cannot confirm existence, current exchange listing or company standing. Extremely long lines have bounded previews while full values stay available for export. Above 1,000 physical lines, native text selection applies to the visible 250-line input page. Checks cover all pages.

For CSV imports choose **Text** for identifiers and code columns to keep leading zeros. Potential formula cells receive an apostrophe. Clipboard copies remain plain text. See the [spreadsheet notes](docs/validation-rules.md#spreadsheet-boundary).

## Vercel deployment

1. In [Vercel Import](https://vercel.com/new/import) select the GitHub repository `karthikhs25/cin-decode` and use its root directory.
2. Select Vite and Node.js 24.x. Use `npm ci` for installation, `npm run build` for the build and `dist` for output. No environment variables are required.
3. Deploy from `main`. For a public demo check production access in a signed-out browser. Reload the root path and try a sample, a CSV download and a mobile viewport.

[vercel.json](vercel.json) supplies build settings and security headers. The app has one route at the root. See [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite). No live deployment URL is claimed.

## Assessment handoff

Codex assisted with research, implementation, testing and documentation. [Decision notes](docs/decisions.md) record assumptions and actual fixes. Export **all original AI conversations** with the chat application's export functionality. Place the genuine Markdown exports in `ai-chats/` for submission. Review them for private material before sharing. No conversation was reconstructed.

For your personal demonstration, use the [short checklist](docs/testing.md#personal-demonstration-checklist).
