# Spec: KRA Personal Identification Number (PIN) (Kenya) — C

- **Package**: `kenya-kra-personal-identification-number-with-c`
- **Source**: [`src/kenya_kra_personal_identification_number.c`](../src/kenya_kra_personal_identification_number.c)
- **Status**: implemented
- **Twin**: the Rust crate `kenya-kra-personal-identification-number`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `kenya-kra-personal-identification-number` components and validator; [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)

This file is the contract for the package and the source of truth. Where the code, the
Doxygen comments, the README or the tests disagree with it, this file wins: fix the other file, or
change this spec on purpose and bring the others, and the Rust twin, into line in the same change.

## Identifier

| | |
|---|---|
| Country | Kenya |
| ISO 3166 code | `KE` |
| Identifier | KRA Personal Identification Number (PIN) |
| Native name | KRA Personal Identification Number (PIN) |
| Check digit | none published |

Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or other entity), nine digits and a final letter whose algorithm is not published. Not the same as the national ID number or Maisha Namba.

Where a person finds it: Printed on the KRA PIN certificate from the iTax portal, and on eTIMS invoices, payslips and tax returns.

## Format

Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or other entity), nine digits and a final letter whose algorithm is not published. Not the same as the national ID number or Maisha Namba.

## Normalization

### `size_t kenya_kra_personal_identification_number_compact(const char *value, char *out, size_t out_size)`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; `NULL` compacts to the empty string; returns the full length and writes at most `out_size` bytes, NUL included.
- Idempotent: `compact(compact(x)) == compact(x)`.

| Input | `compact` |
|---|---|
| `A123456789Z` | `A123456789Z` |

## Contract

### `kenya_kra_personal_identification_number_result kenya_kra_personal_identification_number_validate(const char *value)`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Eleven characters: A for an individual (P for a company or other entity), nine digits and a final letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's algorithm is not published, so the shape is checked.
- The rules are tried in this order and the first broken is returned:

1. `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_LENGTH`: too few or too many characters once separators are removed.
3. `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK`, `Err(Error::K)` ↔ `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_K`).

- `kenya_kra_personal_identification_number_validate` returns `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK` (zero) or exactly one of the five error kinds; `NULL` gives `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS`.
- `kenya_kra_personal_identification_number_is_valid(x)` is true exactly when `kenya_kra_personal_identification_number_validate(x)` is `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK`.
- `kenya_kra_personal_identification_number_compact(x, out, size)` returns the length of the compact form and, when `out` is not `NULL` and `size` is not zero, writes as much of it as fits followed by a NUL (as `snprintf` does); `out` may be `NULL` (then nothing is written).
- `kenya_kra_personal_identification_number_parse(x, &v)` returns what `kenya_kra_personal_identification_number_validate(x)` returns; on `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK`, `v.compact` holds the compact form, otherwise the empty string.
- `kenya_kra_personal_identification_number_describe(k)` returns the fixed description of `k`, the same text as the Rust crate's `Display`.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS` | `characters that cannot appear in this identifier` | yes |
| `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_LENGTH` | `the wrong number of characters` | yes |
| `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHECKSUM` | `the check digit or check letter does not match` | no |
| `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_DATE` | `an embedded date that is not a real calendar date` | no |
| `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE` | `a structural rule of the scheme is broken` | yes |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `A123456789Z` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK` |
| `A12345678Z` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_LENGTH` |
| `B123456789Z` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE` |
| `A1234567890` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE` |
| `P051234567Q` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK` |
| `§123456789Z` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS` |

## Invariants

- Pure: no I/O, no global state, no locale; the same input always gives the same result.
- Total: no string makes validation fail with anything other than an error kind, including empty
  strings, multi-byte characters at any position and strings of any length.
- No runtime dependencies, no code shared with other packages.
- Errors never echo the input.

## Out of scope

- Whether the identifier was issued, is current, or belongs to a particular person.
- Formatting an identifier for display with separators.
- Other identifiers issued by the same authority with a different shape.

## Change workflow

A change to a rule, a signature or an error condition updates, together and in the same change:

1. this file, and the Rust twin's spec;
2. the code in `src/kenya_kra_personal_identification_number.c`, and the Rust twin's;
3. the Doxygen comments and the README;
4. the tests, including the worked examples table above.

## References

- [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)
- Lily Design System `kenya-kra-personal-identification-number-input` and `kenya-kra-personal-identification-number-view` component documentation.
