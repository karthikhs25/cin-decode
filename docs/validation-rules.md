# Validation contract

All issue positions are one-based and inclusive in the normalized value. A Unicode code point counts as one position. Original line numbers include blank lines.

1. Split CRLF as one break. Also recognize LF, CR, NEL, line separator and paragraph separator. Preserve each original line. Ignore lines empty after trimming. Uppercase only ASCII a–z. Internal spaces, tabs, non-ASCII digits, invisible characters and alternate dashes remain visible to the validator.
2. Recognize complete shapes first. Use a CIN prefix or several aligned letter and number fields to identify likely CIN mistakes. Use near-matches around the LLPIN separator, letter prefix or numeric suffix for LLPIN mistakes. Ambiguous strings remain unknown. A candidate is a diagnostic hint.
3. For a mis-sized CIN report length and unsupported characters. Do not guess how to shift the fields. For 21 code points check each field independently. At most eight unsupported characters receive separate diagnostics on any line. Field checks still run.
4. An error determines **Invalid**. With only warnings the result is **Needs review**. With no issues the result is **Valid format**. Only subsequent occurrences are duplicates. Each points to the original line regardless of validation status.

## CIN

`^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$` describes the shape. Field checks provide the diagnostics and lookups.

| Positions | Example | Rule                                                                   |
| --------- | ------- | ---------------------------------------------------------------------- |
| 1         | L       | Listed or U for unlisted, as encoded                                   |
| 2–6       | 17110   | Five ASCII digits. Preserve zeros and historical codes                 |
| 7–8       | MH      | Two ASCII letters. Unknown jurisdiction warns                          |
| 9–12      | 1973    | Four ASCII digits. Zero and future years fail. Earlier than 1800 warns |
| 13–15     | PLC     | Three ASCII letters. Unknown classification, including PLN, warns      |
| 16–21     | 019786  | Six ASCII digits. Store as text                                        |

For `X72900XX2099XYZ12345A` with the evaluation year set to 2025, the listing, year and registration fields fail. State XX and type XYZ both produce warnings. Industry `72900` is still available. Unsupported field values have null decoded meanings.

## LLPIN

`^[A-Z]{3}-[0-9]{4}$`. Only ASCII hyphen-minus is accepted. `AAA1234` and `AAA–1234` suggest `AAA-1234`. Choosing the correction edits that source line and requires another check. Valid results show Limited Liability Partnership, listing not applicable, state and year not encoded. A lookup is required for additional details.

## Spreadsheet boundary

All result rows retain original and normalized values. CSV uses a UTF-8 BOM, CRLF records, quotes every field, doubles embedded quotes and adds an apostrophe before potential formula prefixes, including leading control characters and full-width formula symbols. The neutralized cells differ from the in-memory original for safety. Copy actions use normalized plain text. Treat the clipboard as untrusted if pasting into a spreadsheet.

Import CSV through the spreadsheet's text import workflow and set identifier and code columns to **Text** before loading. Automatic type detection can discard zeros. CSV carries no type metadata and saving and reopening it can undo escaping. See [Microsoft's import guidance](https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers) and [OWASP on CSV injection](https://community.owasp.org/attacks/CSV_Injection).
