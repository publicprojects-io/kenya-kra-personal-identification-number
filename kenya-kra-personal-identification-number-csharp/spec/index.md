# Spec: KRA Personal Identification Number (PIN) (Kenya) — C#

- **Package**: `PublicProjects.KenyaKraPersonalIdentificationNumber`
- **Source**: [`src/PublicProjects.KenyaKraPersonalIdentificationNumber/KenyaKraPersonalIdentificationNumber.cs`](../src/PublicProjects.KenyaKraPersonalIdentificationNumber/KenyaKraPersonalIdentificationNumber.cs)
- **Status**: implemented
- **Twin**: the Rust crate `kenya-kra-personal-identification-number`, whose spec has the same rules and worked examples
- **Rules source**: Lily Design System `kenya-kra-personal-identification-number` components and validator; [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)

This file is the contract for the package and the source of truth. Where the code, the
XML documentation, the README or the tests disagree with it, this file wins: fix the other file, or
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

### `KenyaKraPersonalIdentificationNumber.Compact(string value) : string`

- The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
- Total over strings; throws `ArgumentNullException` only for null.
- Idempotent: `Compact(Compact(x)) == Compact(x)`.

| Input | `compact` |
|---|---|
| `A123456789Z` | `A123456789Z` |

## Contract

### `KenyaKraPersonalIdentificationNumber.Validate(string value) : KenyaKraPersonalIdentificationNumberError?`

- Validates the compact form; therefore validating `x` and validating `compact(x)` agree.
- Rules: Eleven characters: A for an individual (P for a company or other entity), nine digits and a final letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's algorithm is not published, so the shape is checked.
- The rules are tried in this order and the first broken is returned:

1. `KenyaKraPersonalIdentificationNumberError.Characters`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
2. `KenyaKraPersonalIdentificationNumberError.Length`: too few or too many characters once separators are removed.
3. `KenyaKraPersonalIdentificationNumberError.Structure`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.

- Nothing is repaired: no trimming to length, padding, re-casing or guessing.
- `null` means well formed, not issued.
- For every string, the result is the same as the Rust crate's `validate`
  (`Ok(())` ↔ `null`, `Err(Error::K)` ↔ `KenyaKraPersonalIdentificationNumberError.K`).

- `KenyaKraPersonalIdentificationNumber.IsValid(x)` is true exactly when `Validate(x)` is null; it is false for null.
- `KenyaKraPersonalIdentificationNumber.Parse(x)` throws `KenyaKraPersonalIdentificationNumberException` with `Error == e` exactly when `Validate(x) == e`; otherwise it holds `Compact(x)`.
- `KenyaKraPersonalIdentificationNumber.TryParse(x, out id)` returns false exactly when `Parse` would throw.
- `Value` and `ToString()` give the compact form; equality and hashing compare it.
- The constructor is private; `default` holds an empty string and was never validated.

### Error kinds

| Kind | Description | Reachable in this package |
|---|---|---|
| `KenyaKraPersonalIdentificationNumberError.Characters` | `characters that cannot appear in this identifier` | yes |
| `KenyaKraPersonalIdentificationNumberError.Length` | `the wrong number of characters` | yes |
| `KenyaKraPersonalIdentificationNumberError.Checksum` | `the check digit or check letter does not match` | no |
| `KenyaKraPersonalIdentificationNumberError.Date` | `an embedded date that is not a real calendar date` | no |
| `KenyaKraPersonalIdentificationNumberError.Structure` | `a structural rule of the scheme is broken` | yes |

No error carries any part of the input.

## Worked examples

Each row is asserted by the package's tests, and by the Rust twin's.

| Input | Result |
|---|---|
| `A123456789Z` | `null` |
| `A12345678Z` | `KenyaKraPersonalIdentificationNumberError.Length` |
| `B123456789Z` | `KenyaKraPersonalIdentificationNumberError.Structure` |
| `A1234567890` | `KenyaKraPersonalIdentificationNumberError.Structure` |
| `P051234567Q` | `null` |
| `§123456789Z` | `KenyaKraPersonalIdentificationNumberError.Characters` |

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
2. the code in `src/PublicProjects.KenyaKraPersonalIdentificationNumber/KenyaKraPersonalIdentificationNumber.cs`, and the Rust twin's;
3. the XML documentation and the README;
4. the tests, including the worked examples table above.

## References

- [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)
- Lily Design System `kenya-kra-personal-identification-number-input` and `kenya-kra-personal-identification-number-view` component documentation.
