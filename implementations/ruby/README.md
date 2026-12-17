# kenya-kra-personal-identification-number-with-ruby

Validate the **KRA Personal Identification Number (PIN)** of **Kenya** in Ruby.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Ruby twin of the Rust crate [`kenya-kra-personal-identification-number`](https://github.com/publicprojects-io/kenya-kra-personal-identification-number/tree/main/implementations/rust): same rules, same results.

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
gem install publicprojects-kenya-kra-personal-identification-number
```

Or in a Gemfile:

```ruby
gem "publicprojects-kenya-kra-personal-identification-number"
```

The gem needs Ruby 3.0 or later and has no dependencies. Load it with `require "publicprojects/kenya_kra_personal_identification_number"`; everything lives in the module `PublicProjects::KenyaKraPersonalIdentificationNumber`, so gems of this family can be loaded together.

## Quick start

```ruby
require "publicprojects/kenya_kra_personal_identification_number"

# A well-formed value passes.
PublicProjects::KenyaKraPersonalIdentificationNumber.validate("A123456789Z") # => nil
PublicProjects::KenyaKraPersonalIdentificationNumber.valid?("A123456789Z") # => true

# A malformed value fails with the rule it broke.
PublicProjects::KenyaKraPersonalIdentificationNumber.validate("§123456789Z") # => :characters
```

## Tutorial

### 1. Validate what the user typed

```ruby
require "publicprojects/kenya_kra_personal_identification_number"

typed = "A123456789Z"
PublicProjects::KenyaKraPersonalIdentificationNumber.validate(typed) # => nil
PublicProjects::KenyaKraPersonalIdentificationNumber.valid?(typed) # => true
```

### 2. Tell the user what is wrong

```ruby
require "publicprojects/kenya_kra_personal_identification_number"

messages = {
  characters: "This number contains characters that are not allowed.",
  length: "This number has the wrong number of characters.",
  checksum: "This number looks mistyped: its check digit does not match.",
  date: "The date of birth in this number is not a real date.",
  structure: "This number does not follow the issuing rules."
}

error = PublicProjects::KenyaKraPersonalIdentificationNumber.validate("§123456789Z")
error # => :characters
messages.fetch(error) # => "This number contains characters that are not allowed."
```

### 3. Keep the validated value

```ruby
require "publicprojects/kenya_kra_personal_identification_number"

number = PublicProjects::KenyaKraPersonalIdentificationNumber::Identifier.parse("A123456789Z")
number.value # => "A123456789Z"
number.to_s # => "A123456789Z"
"stored #{number.value.length} characters" # => "stored 11 characters"
```

### 4. Normalize before storing

```ruby
require "publicprojects/kenya_kra_personal_identification_number"

PublicProjects::KenyaKraPersonalIdentificationNumber.compact("A123456789Z") # => "A123456789Z"
```

### 5. Check many values at once

```ruby
require "publicprojects/kenya_kra_personal_identification_number"

inputs = ["A123456789Z", "§123456789Z", ""]
inputs.select { |value| PublicProjects::KenyaKraPersonalIdentificationNumber.valid?(value) } # => ["A123456789Z"]
inputs.count { |value| PublicProjects::KenyaKraPersonalIdentificationNumber.validate(value) } # => 2
```

### 6. Catch an invalid value

```ruby
require "publicprojects/kenya_kra_personal_identification_number"

error =
  begin
    PublicProjects::KenyaKraPersonalIdentificationNumber::Identifier.parse("§123456789Z")
  rescue PublicProjects::KenyaKraPersonalIdentificationNumber::Error => e
    e
  end
error.kind # => :characters
error.message # => "characters that cannot appear in this identifier"
PublicProjects::KenyaKraPersonalIdentificationNumber.describe(:characters) # => "characters that cannot appear in this identifier"

PublicProjects::KenyaKraPersonalIdentificationNumber::Identifier.try_parse("§123456789Z") # => nil
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `A123456789Z` | `nil` |
| `A12345678Z` | `:length` |
| `B123456789Z` | `:structure` |
| `A1234567890` | `:structure` |
| `P051234567Q` | `nil` |
| `§123456789Z` | `:characters` |

## Format

Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or other entity), nine digits and a final letter whose algorithm is not published. Not the same as the national ID number or Maisha Namba.

## Validation rules

Eleven characters: A for an individual (P for a company or other entity), nine digits and a final letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's algorithm is not published, so the shape is checked.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `:characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§123456789Z` |
| `:length` | too few or too many characters once separators are removed | `A12345678Z` |
| `:structure` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `B123456789Z` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `PublicProjects::KenyaKraPersonalIdentificationNumber.validate(value) -> Symbol or nil` | Check a value; on failure, name the rule it broke. |
| `PublicProjects::KenyaKraPersonalIdentificationNumber.valid?(value) -> true or false` | Check a value when only yes or no matters. |
| `PublicProjects::KenyaKraPersonalIdentificationNumber.compact(value) -> String` | The normalized form that is validated and stored. |
| `PublicProjects::KenyaKraPersonalIdentificationNumber.describe(kind) -> String` | A fixed description of an error kind. |
| `PublicProjects::KenyaKraPersonalIdentificationNumber::Identifier` | A validated, frozen value: `.parse(value)` or `.new(value)` (raise `Error`), `.try_parse(value)` (returns `nil`), `#value`, `#to_s`; `==`, `eql?`, `hash` and `<=>` use the compact form. |
| `PublicProjects::KenyaKraPersonalIdentificationNumber::Error` | Raised by `parse`; `#kind` names the rule (`:characters`, `:length`, `:checksum`, `:date`, `:structure`). Subclass of `ArgumentError`. |
| `PublicProjects::KenyaKraPersonalIdentificationNumber::KINDS` | The five error kinds, in order. |

A value that is not a `String` is a programming error, not invalid data: every function raises `TypeError` for it. Input is read as UTF-8: a string in another encoding is converted, and invalid bytes never raise (they are reported as `:characters` like any other character outside the scheme). Full documentation is in the YARD comments (`yard doc`).

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the YARD documentation comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Warning-free under `ruby -w`; frozen string literals; ASCII-only character tests (explicit ranges such as `[0-9]`, never `[[:digit:]]`, which accepts other scripts), as the Rust crate's byte tests.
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
rake test               # unit tests, worked examples and the README examples
ruby -wc lib/**/*.rb     # syntax and warnings
gem build *.gemspec
```

## References

- [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)
- [Specification](spec/index.md)
- Lily Design System `kenya-kra-personal-identification-number-input` and `kenya-kra-personal-identification-number-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
