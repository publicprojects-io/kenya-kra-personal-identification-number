# KRA Personal Identification Number (PIN) (Kenya)

Validate the **KRA Personal Identification Number (PIN)** of **Kenya** across
15 programming languages, backed by a single language-neutral specification.

## At a glance

| | |
|---|---|
| Country | Kenya, ISO 3166 code `KE` |
| Identifier | KRA Personal Identification Number (PIN) |
| Native name | KRA Personal Identification Number (PIN) |
| Example | `A123456789Z` (compact form `A123456789Z`) |
| Check digit | none published; format rules only |
| Error kinds reported | `Characters`, `Length`, `Structure` |

Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or other entity), nine digits and a final letter whose algorithm is not published. Not the same as the national ID number or Maisha Namba.

**Where to find it:** Printed on the KRA PIN certificate from the iTax portal, and on eTIMS invoices, payslips and tax returns.

## Format and validation rules

**Format:** Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or other entity), nine digits and a final letter whose algorithm is not published. Not the same as the national ID number or Maisha Namba.

**Rules:** Eleven characters: A for an individual (P for a company or other entity), nine digits and a final letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's algorithm is not published, so the shape is checked.

Validation is not verification: a valid value is well formed, not proof that the identifier was
issued or belongs to a particular person.

## Specification

- [Language-neutral specification](../specifications/kenya-kra-personal-identification-number-with-specifications/spec/index.md)
- [Algorithm (pseudocode)](../specifications/kenya-kra-personal-identification-number-with-specifications/spec/algorithm.md)
- [Test vectors (JSON)](../specifications/kenya-kra-personal-identification-number-with-specifications/test-vectors.json)
- [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)

## Implementations

Every package is standalone, has zero runtime dependencies, and agrees with the Rust reference
crate on every input:

| Language | Package | Documentation | Package spec |
|---|---|---|---|
| C | [`kenya-kra-personal-identification-number-c`](kenya-kra-personal-identification-number-c/) | [README](kenya-kra-personal-identification-number-c/README.md) | [spec](kenya-kra-personal-identification-number-c/spec/index.md) |
| C++ | [`kenya-kra-personal-identification-number-cpp`](kenya-kra-personal-identification-number-cpp/) | [README](kenya-kra-personal-identification-number-cpp/README.md) | [spec](kenya-kra-personal-identification-number-cpp/spec/index.md) |
| C# | [`kenya-kra-personal-identification-number-csharp`](kenya-kra-personal-identification-number-csharp/) | [README](kenya-kra-personal-identification-number-csharp/README.md) | [spec](kenya-kra-personal-identification-number-csharp/spec/index.md) |
| Elixir | [`kenya-kra-personal-identification-number-elixir`](kenya-kra-personal-identification-number-elixir/) | [README](kenya-kra-personal-identification-number-elixir/README.md) | [spec](kenya-kra-personal-identification-number-elixir/spec/index.md) |
| Go | [`kenya-kra-personal-identification-number-go`](kenya-kra-personal-identification-number-go/) | [README](kenya-kra-personal-identification-number-go/README.md) | [spec](kenya-kra-personal-identification-number-go/spec/index.md) |
| Java | [`kenya-kra-personal-identification-number-java`](kenya-kra-personal-identification-number-java/) | [README](kenya-kra-personal-identification-number-java/README.md) | [spec](kenya-kra-personal-identification-number-java/spec/index.md) |
| JavaScript | [`kenya-kra-personal-identification-number-javascript`](kenya-kra-personal-identification-number-javascript/) | [README](kenya-kra-personal-identification-number-javascript/README.md) | [spec](kenya-kra-personal-identification-number-javascript/spec/index.md) |
| Kotlin | [`kenya-kra-personal-identification-number-kotlin`](kenya-kra-personal-identification-number-kotlin/) | [README](kenya-kra-personal-identification-number-kotlin/README.md) | [spec](kenya-kra-personal-identification-number-kotlin/spec/index.md) |
| PHP | [`kenya-kra-personal-identification-number-php`](kenya-kra-personal-identification-number-php/) | [README](kenya-kra-personal-identification-number-php/README.md) | [spec](kenya-kra-personal-identification-number-php/spec/index.md) |
| Python | [`kenya-kra-personal-identification-number-python`](kenya-kra-personal-identification-number-python/) | [README](kenya-kra-personal-identification-number-python/README.md) | [spec](kenya-kra-personal-identification-number-python/spec/index.md) |
| Ruby | [`kenya-kra-personal-identification-number-ruby`](kenya-kra-personal-identification-number-ruby/) | [README](kenya-kra-personal-identification-number-ruby/README.md) | [spec](kenya-kra-personal-identification-number-ruby/spec/index.md) |
| Rust | [`kenya-kra-personal-identification-number-rust`](kenya-kra-personal-identification-number-rust/) | [README](kenya-kra-personal-identification-number-rust/README.md) | [spec](kenya-kra-personal-identification-number-rust/spec/index.md) |
| Swift | [`kenya-kra-personal-identification-number-swift`](kenya-kra-personal-identification-number-swift/) | [README](kenya-kra-personal-identification-number-swift/README.md) | [spec](kenya-kra-personal-identification-number-swift/spec/index.md) |
| TypeScript | [`kenya-kra-personal-identification-number-typescript`](kenya-kra-personal-identification-number-typescript/) | [README](kenya-kra-personal-identification-number-typescript/README.md) | [spec](kenya-kra-personal-identification-number-typescript/spec/index.md) |
| Zig | [`kenya-kra-personal-identification-number-zig`](kenya-kra-personal-identification-number-zig/) | [README](kenya-kra-personal-identification-number-zig/README.md) | [spec](kenya-kra-personal-identification-number-zig/spec/index.md) |

## Privacy and security

A national identifier is personal data. Validate it at the point of entry, store it only where
needed, and keep it out of logs, URLs, analytics, and error messages. None of these packages log,
store, or transmit input, and their errors carry no part of the rejected value.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](../LICENSE.md).
