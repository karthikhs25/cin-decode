# Architecture

CIN Decode is a static, single-route React application. The browser owns input, validation, filtering, accessible dialogs and download generation. Production uses local JS, CSS, SVG and WOFF2 assets. The deployment needs no API, keys, data store or scheduled job.

## Flow

1. `InputPanel` accepts text. `useValidation` keeps the complete text in memory, splits physical lines and counts nonempty rows. Above 1,000 physical lines it exposes 250 lines at a time. A page edit replaces only that range. A suggested fix uses the original one-based line number.
2. `processBatch` captures one clock year for all rows. Pure `validate` normalizes a line, selects a detector path and merges available fields with explicit nulls. Each issue carries a stable code, field, severity, message and optional positions or a suggested value.
3. A batch-local Map records the first line for each normalized input. The runner samples elapsed time every 128 lines and yields to the browser after about 12 ms. At 2,000 lines it also yields before the loop does expensive work. Progress represents source lines visited. Cancellation uses AbortController. Editing cancels in-flight work, drops previous results and removes export controls.
4. `useResultFilters` derives summary counts and a separate list of invalid rows. The chosen category, entity and query intersect. Sorting works on a filtered copy. Original line numbers are stable row keys. ResultsTable renders only the current 25 rows and at most one expanded detail. Mobile styles reuse the same data and controls.
5. `Breakdown` reads the same result model for the guide and the selected CIN. `exportCSV` receives either all rows in source order, the filtered and sorted rows across pages, or all invalid rows. The browser downloads a temporary Blob URL and revokes it after use.

## Boundaries and cost

| Layer                                           | Responsibility                                                                          |
| ----------------------------------------------- | --------------------------------------------------------------------------------------- |
| [Core](../src/core/)                            | Normalization, detection, decoding, issues and batch execution. No React or DOM imports |
| [Data](../src/data/) and [types](../src/types/) | Versioned reference facts, examples and result contracts                                |
| [Hooks](../src/hooks/)                          | In-memory state, abort lifecycle, input paging and derived result sets                  |
| [Components](../src/components/)                | Keyboard and pointer interaction, help, diagnostics and rendering                       |
| [Export](../src/utils/exportCSV.ts)             | Serialization and download separated into two functions                                 |

For total input size B and n identifiers, normalization and expected batch work are O(B + n). Storage includes the input, normalized values, results and a temporary first-occurrence map. Search scans the current data. Explicit sorting costs O(n log n) comparisons. CSV assembly is linear in exported text size and allocates the full output. Extremely large batches remain subject to available browser memory.

All pasted content renders as text. Spell checking is off on identifier input and search. No identifier is appended to navigation, logging or analytics. Static deployment headers disable network connections from scripts. The external MCA and GitHub links open only on user action without referrer data. Browser history restoration, clipboard contents and files are controlled by the browser or operating system.
