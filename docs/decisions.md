# Engineering decisions

## UI and runtime

React makes one result model usable in a guide, a sortable table and stacked mobile rows. Strict TypeScript forces callers to handle unavailable LLPIN details and unknown lookup values. Vite builds a static artifact. Local fonts and minimal SVGs avoid third-party requests. The assessment specified this stack. A backend would add a data transfer and operational dependency without improving format validation.

Full registry verification would require a separately authorized source, an independent privacy design and a freshness policy. This tool has none of those dependencies. A valid result only describes the shape and local reference checks.

## Why parsing is field-based

Regular expressions recognize common shapes efficiently. They cannot explain simultaneous field failures, distinguish a historical alias from an unknown code, or compare a year with a supplied clock. A bad length can shift every subsequent field. The length branch avoids misleading positional errors in that case.

- Original state and type codes remain available even when their labels are unknown. The [research notes](research.md) explain the evidence for aliases and PLN. A strict current-code allowlist would incorrectly reject historical examples.
- Industry and registration digits remain strings. Converting 000002 to 2 would lose information. The only numeric CIN field is the year.
- A public company can encode U. Listing status and company type use separate checks.
- A domestic LLPIN provides no reliable basis to infer location, incorporation year or legal status. The UI names those missing facts and refers users to MCA master data.
- Errors take priority over independent reference warnings. Duplicates remain a separate property so a repeated invalid row can still be found and exported.

## Responsiveness

The initial alternatives were synchronous parsing, a worker and time-budgeted batches. Short inputs finish immediately. Yielding supports cancellation without structured-cloning tens of thousands of result objects. Pagination keeps the DOM bounded and preserves table navigation. The browser test exposed a separate bottleneck in editing large text, so the input is paginated too. Revisit a worker or streaming export if profiling on target devices shows long tasks.

## Reproduced defects and fixes

| Reproduction                                         | Diagnosis and fix                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Open mixed results at 390 px                         | A CSS selector for duplicate notes overrode the layout of the duplicate summary tile. Scoping the selector to the identifier cell restored alignment. Playwright checks the centers on mobile.                                                                                                                 |
| Open Privacy from the header and press Escape        | Removing the dialog during cancellation left the opener inactive. Capture and restore the opener when the dialog closes. A keyboard test checks focus.                                                                                                                                                         |
| Fill a native textarea with 50,000 lines in Chromium | The 90-second test timed out at the fill operation. A separate clipboard-button run also exceeded a 15-second wait to show the count. Intercept large plain-text pastes before native insertion and expose bounded editable pages. A real Ctrl+V test checks cancellation, retry, pagination and the last row. |
| Try `AAA12345`                                       | A permissive separator capture could suggest discarding a digit. Exclude letters and numbers from replacement suggestions. Regression tests include a full-width digit.                                                                                                                                        |
| Query segment and summary button names in jsdom      | Adjacent inline spans were announced as joined text in the test environment. Give those controls explicit accessible names with spaces and test their meaning.                                                                                                                                                 |

## Format guide stability

With the page scrolled to the bottom at 780 × 728, moving from L to PLC used to add and remove 56.5 px of height as the cursor crossed the gap. A centered dialog also moved when the new text wrapped. The explanation now reserves the height of its longest wrapped message. Leaving a segment keeps the last preview until the pointer reaches another segment or exits the group. Playwright checks the guide position, page height, scroll offset and mobile dialog bounds.

## Assessment provenance

Codex assisted with source research, interface design, implementation, tests, browser inspection and documentation. Rules supplied by the assessment and local policy choices are distinguished from evidence in the research notes. The request, subsequent steering and tool outputs remain in the real conversation. The repository has a reserved `ai-chats/` directory. Only genuine chat exports belong there.
