# Spec: KRA Personal Identification Number (PIN) (Kenya)

- **Crate**: `kenya-kra-personal-identification-number`
- **Module**: [`src/lib.rs`](../src/lib.rs)
- **Status**: implemented
- **Rules source**: Lily Design System `kenya-kra-personal-identification-number` components and validator; [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)

This file is the contract for the crate and the source of truth. Where the code, the rustdoc,
the README or the tests disagree with it, this file wins: fix the other file, or change this
spec on purpose and bring the others into line in the same change.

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

### `compact(value: &str) -> String`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total: returns for every input and never panics.
- Idempotent: `compact(&compact(x)) == compact(x)`.

| Input | `compact` |
|---|---|
| `A123456789Z` | `A123456789Z` |

## Contract

### `validate(value: &str) -> Result<(), Error>`

- Validates `compact(value)`; therefore `validate(x) == validate(&compact(x))`.
- Rules: Eleven characters: A for an individual (P for a company or other entity), nine digits and a final letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's algorithm is not published, so the shape is checked.
- The rules are tried in this order and the first broken is returned:

1. `Characters`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `Length`: too few or too many characters once separators are removed.
3. `Structure`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `Ok(())` means well formed, not issued.

### `is_valid(value: &str) -> bool`

- `is_valid(x) == validate(x).is_ok()`.

### `KenyaKraPersonalIdentificationNumber`

- `KenyaKraPersonalIdentificationNumber::parse(x)` is `Err(e)` iff `validate(x) == Err(e)`, and otherwise holds `compact(x)`.
- `FromStr` and `TryFrom<&str>` behave exactly as `parse`.
- `as_str`, `into_string`, `Display` and `AsRef<str>` give the compact form.
- `Eq`, `Ord` and `Hash` compare the compact form.

### `Error`

| Variant | Display text | Reachable in this crate |
|---|---|---|
| `Characters` | `characters that cannot appear in this identifier` | yes |
| `Length` | `the wrong number of characters` | yes |
| `Checksum` | `the check digit or check letter does not match` | no |
| `Date` | `an embedded date that is not a real calendar date` | no |
| `Structure` | `a structural rule of the scheme is broken` | yes |

An `Error` carries no part of the input.

## Worked examples

Each row is asserted by the crate's tests.

| Input | `validate` |
|---|---|
| `A123456789Z` | `Ok(())` |
| `A12345678Z` | `Err(Error::Length)` |
| `B123456789Z` | `Err(Error::Structure)` |
| `A1234567890` | `Err(Error::Structure)` |
| `P051234567Q` | `Ok(())` |
| `§123456789Z` | `Err(Error::Characters)` |

## Invariants

- Pure: no I/O, no global state, no locale; the same input always gives the same result.
- Total: no input panics, including empty strings, multi-byte characters at any position and
  strings of any length.
- No `unsafe`, no dependencies, no code shared with other crates.
- Errors never echo the input.

## Out of scope

- Whether the identifier was issued, is current, or belongs to a particular person.
- Formatting an identifier for display with separators.
- Other identifiers issued by the same authority with a different shape.

## Change workflow

A change to a rule, a signature or an error condition updates, together and in the same change:

1. this file;
2. the code in `src/lib.rs`;
3. the rustdoc and the README;
4. the tests, including the worked examples table above.

## References

- [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)
- Lily Design System `kenya-kra-personal-identification-number-input` and `kenya-kra-personal-identification-number-view` component documentation.
