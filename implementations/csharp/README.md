# PublicProjects.KenyaKraPersonalIdentificationNumber

Validate the **KRA Personal Identification Number (PIN)** of **Kenya** in C#.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The C# twin of the Rust crate [`kenya-kra-personal-identification-number`](https://github.com/publicprojects-io/kenya-kra-personal-identification-number/tree/main/implementations/rust): same rules, same results.

## Introduction

Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or other entity), nine digits and a final letter whose algorithm is not published. Not the same as the national ID number or Maisha Namba.

**Where to find it:** Printed on the KRA PIN certificate from the iTax portal, and on eTIMS invoices, payslips and tax returns.

| | |
|---|---|
| Country | Kenya, ISO 3166 code `KE` |
| Identifier | KRA Personal Identification Number (PIN) |
| Native name | KRA Personal Identification Number (PIN) |
| Check digit | none published; format rules only |

People mistype identifiers. A check digit, where the scheme has one, catches most single-digit
mistakes and swapped neighbours; format and date rules catch much of the rest. Validating at
the point of entry turns a silent data-quality problem into an immediate, specific message.

Validation is not verification. A valid value is well formed; only the issuing authority can say
whether it was issued, and to whom.

## Installation

```sh
dotnet add package PublicProjects.KenyaKraPersonalIdentificationNumber
```

The package targets .NET 8 or later. Everything is in the `PublicProjects` namespace, under names unique to this identifier, so it can be used alongside the other identifier packages of this family.

## Quick start

```csharp
using PublicProjects;

// A well-formed value passes.
KenyaKraPersonalIdentificationNumber.Validate("A123456789Z"); // null
KenyaKraPersonalIdentificationNumber.IsValid("A123456789Z"); // true

// A malformed value fails with the rule it broke.
KenyaKraPersonalIdentificationNumber.Validate("\u00a7123456789Z"); // KenyaKraPersonalIdentificationNumberError.Characters
```

## Tutorial

### 1. Validate what the user typed

```csharp
using PublicProjects;
using Xunit;

var typed = "A123456789Z";
if (KenyaKraPersonalIdentificationNumber.Validate(typed) is null)
{
    // Accept the value.
}
Assert.True(KenyaKraPersonalIdentificationNumber.IsValid(typed));
```

### 2. Tell the user what is wrong

```csharp
using PublicProjects;
using Xunit;

static string Message(KenyaKraPersonalIdentificationNumberError error) => error switch
{
        KenyaKraPersonalIdentificationNumberError.Characters => "This number contains characters that are not allowed.",
        KenyaKraPersonalIdentificationNumberError.Length => "This number has the wrong number of characters.",
        KenyaKraPersonalIdentificationNumberError.Checksum => "This number looks mistyped: its check digit does not match.",
        KenyaKraPersonalIdentificationNumberError.Date => "The date of birth in this number is not a real date.",
        KenyaKraPersonalIdentificationNumberError.Structure => "This number does not follow the issuing rules.",
    _ => "This number is not valid.",
};

var error = KenyaKraPersonalIdentificationNumber.Validate("\u00a7123456789Z");
Assert.Equal("This number contains characters that are not allowed.", error is { } e ? Message(e) : "");
```

### 3. Keep the validated value

```csharp
using PublicProjects;
using Xunit;

static string Record(KenyaKraPersonalIdentificationNumber id) => $"stored {id.Value.Length} characters";

var id = KenyaKraPersonalIdentificationNumber.Parse("A123456789Z");
Assert.Equal("A123456789Z", id.Value);
Assert.Equal("stored 11 characters", Record(id));
```

### 4. Normalize before storing

```csharp
using PublicProjects;
using Xunit;

Assert.Equal("A123456789Z", KenyaKraPersonalIdentificationNumber.Compact("A123456789Z"));
```

### 5. Check many values at once

```csharp
using PublicProjects;
using Xunit;

string[] inputs = ["A123456789Z", "\u00a7123456789Z", ""];
var accepted = inputs.Where(KenyaKraPersonalIdentificationNumber.IsValid).ToArray();
Assert.Equal(new[] { "A123456789Z" }, accepted);

var problems = inputs.Select(KenyaKraPersonalIdentificationNumber.Validate).Where(error => error is not null).ToArray();
Assert.Equal(2, problems.Length);
```

### 6. Catch an invalid value

```csharp
using PublicProjects;
using Xunit;

var thrown = Assert.Throws<KenyaKraPersonalIdentificationNumberException>(() => KenyaKraPersonalIdentificationNumber.Parse("\u00a7123456789Z"));
Assert.Equal(KenyaKraPersonalIdentificationNumberError.Characters, thrown.Error);
Assert.False(KenyaKraPersonalIdentificationNumber.TryParse("\u00a7123456789Z", out _));
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `A123456789Z` | `null` |
| `A12345678Z` | `KenyaKraPersonalIdentificationNumberError.Length` |
| `B123456789Z` | `KenyaKraPersonalIdentificationNumberError.Structure` |
| `A1234567890` | `KenyaKraPersonalIdentificationNumberError.Structure` |
| `P051234567Q` | `null` |
| `§123456789Z` | `KenyaKraPersonalIdentificationNumberError.Characters` |

## Format

Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or other entity), nine digits and a final letter whose algorithm is not published. Not the same as the national ID number or Maisha Namba.

## Validation rules

Eleven characters: A for an individual (P for a company or other entity), nine digits and a final letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's algorithm is not published, so the shape is checked.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `KenyaKraPersonalIdentificationNumberError.Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§123456789Z` |
| `KenyaKraPersonalIdentificationNumberError.Length` | too few or too many characters once separators are removed | `A12345678Z` |
| `KenyaKraPersonalIdentificationNumberError.Structure` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `B123456789Z` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `KenyaKraPersonalIdentificationNumber.Validate(string) : KenyaKraPersonalIdentificationNumberError?` | Check a value; on failure, name the rule it broke. |
| `KenyaKraPersonalIdentificationNumber.IsValid(string?) : bool` | Check a value when only yes or no matters. |
| `KenyaKraPersonalIdentificationNumber.Compact(string) : string` | The normalized form that is validated and stored. |
| `KenyaKraPersonalIdentificationNumber` | A validated value: `Parse` (throws), `TryParse`, `Value`, `ToString`, equality; implements `IParsable`. |
| `KenyaKraPersonalIdentificationNumberError` | `Characters`, `Length`, `Checksum`, `Date`, `Structure`. |
| `KenyaKraPersonalIdentificationNumber.Describe(KenyaKraPersonalIdentificationNumberError) : string` | A fixed description of each error kind. |
| `KenyaKraPersonalIdentificationNumberException` | Thrown by `Parse`; `Error` names the rule. Extends `FormatException`. |

A null string is a programming error, not invalid data: `Validate`, `Compact` and `Parse` throw `ArgumentNullException`, while `IsValid` and `TryParse` return false. Full documentation is in the XML documentation comments.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the XML documentation and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Nullable reference types, warnings as errors, and the recommended .NET analyzers; trimming- and AOT-compatible.
- **Same as Rust.** Results match the Rust crate `kenya-kra-personal-identification-number` for every input.

## Privacy and security

A national identifier is personal data, and in many countries a sensitive one. Validate it where
it is entered; store it only where it is needed; keep it out of logs, URLs, analytics and error
messages. This package never logs, stores or transmits anything, and its errors carry no part
of the input.

## Limitations

- A valid value is well formed, not necessarily issued, current or belonging to the person who
  presents it. Only the issuing authority can confirm that.
- Only published rules are applied. This scheme publishes no check-digit algorithm, so format rules are all that can be checked.
- Rules follow the scheme as documented in the references below; issuing practice can change.

## Development

```sh
dotnet test     # unit tests, worked examples and the README examples
dotnet pack -c Release
```

## References

- [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)
- [Specification](spec/index.md)
- Lily Design System `kenya-kra-personal-identification-number-input` and `kenya-kra-personal-identification-number-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
