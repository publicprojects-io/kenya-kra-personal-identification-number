# kenya-kra-personal-identification-number-with-php

Validate the **KRA Personal Identification Number (PIN)** of **Kenya** in PHP.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The PHP twin of the Rust crate [`kenya-kra-personal-identification-number`](https://github.com/publicprojects-io/kenya-kra-personal-identification-number/tree/main/implementations/rust): same rules, same results.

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
composer require publicprojects/kenya-kra-personal-identification-number-with-php
```

The package needs PHP 8.1 or later and no extension beyond the core. Its namespace is `PublicProjects\KenyaKraPersonalIdentificationNumber`, so it can be used alongside the other identifier packages of this family.

## Quick start

```php
use PublicProjects\KenyaKraPersonalIdentificationNumber\KenyaKraPersonalIdentificationNumber;

// A well-formed value passes.
KenyaKraPersonalIdentificationNumber::validate('A123456789Z'); // null
KenyaKraPersonalIdentificationNumber::isValid('A123456789Z'); // true

// A malformed value fails with the rule it broke.
KenyaKraPersonalIdentificationNumber::validate('§123456789Z'); // ErrorKind::Characters
```

## Tutorial

### 1. Validate what the user typed

```php
use PublicProjects\KenyaKraPersonalIdentificationNumber\KenyaKraPersonalIdentificationNumber;

$typed = 'A123456789Z';
if (KenyaKraPersonalIdentificationNumber::validate($typed) === null) {
    // Accept the value.
    echo "accepted\n";
}

// Prints:
// accepted
```

### 2. Tell the user what is wrong

```php
use PublicProjects\KenyaKraPersonalIdentificationNumber\KenyaKraPersonalIdentificationNumber;
use PublicProjects\KenyaKraPersonalIdentificationNumber\ErrorKind;

$message = fn (ErrorKind $error): string => match ($error) {
    ErrorKind::Characters => 'This number contains characters that are not allowed.',
    ErrorKind::Length => 'This number has the wrong number of characters.',
    ErrorKind::Checksum => 'This number looks mistyped: its check digit does not match.',
    ErrorKind::Date => 'The date of birth in this number is not a real date.',
    ErrorKind::Structure => 'This number does not follow the issuing rules.',
};

$error = KenyaKraPersonalIdentificationNumber::validate('§123456789Z');
if ($error !== null) {
    echo $message($error), "\n";
}

// Prints:
// This number contains characters that are not allowed.
```

### 3. Keep the validated value

```php
use PublicProjects\KenyaKraPersonalIdentificationNumber\KenyaKraPersonalIdentificationNumber;

$id = KenyaKraPersonalIdentificationNumber::parse('A123456789Z');
echo $id, "\n";
echo 'stored ', strlen($id->value()), " characters\n";

// Prints:
// A123456789Z
// stored 11 characters
```

### 4. Normalize before storing

```php
use PublicProjects\KenyaKraPersonalIdentificationNumber\KenyaKraPersonalIdentificationNumber;

echo KenyaKraPersonalIdentificationNumber::compact('A123456789Z'), "\n";

// Prints:
// A123456789Z
```

### 5. Check many values at once

```php
use PublicProjects\KenyaKraPersonalIdentificationNumber\KenyaKraPersonalIdentificationNumber;

$inputs = ['A123456789Z', '§123456789Z', ''];
$accepted = array_values(array_filter($inputs, KenyaKraPersonalIdentificationNumber::isValid(...)));
$problems = count($inputs) - count($accepted);
echo count($accepted), ' ', $problems, "\n";

// Prints:
// 1 2
```

### 6. Catch an invalid value

```php
use PublicProjects\KenyaKraPersonalIdentificationNumber\KenyaKraPersonalIdentificationNumber;
use PublicProjects\KenyaKraPersonalIdentificationNumber\IdentifierException;

try {
    KenyaKraPersonalIdentificationNumber::parse('§123456789Z');
} catch (IdentifierException $e) {
    echo $e->kind()->name, "\n";
    echo $e->getMessage(), "\n";
}
echo KenyaKraPersonalIdentificationNumber::tryParse('§123456789Z') === null ? 'null' : 'parsed', "\n";

// Prints:
// Characters
// characters that cannot appear in this identifier
// null
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `A123456789Z` | `null` |
| `A12345678Z` | `ErrorKind::Length` |
| `B123456789Z` | `ErrorKind::Structure` |
| `A1234567890` | `ErrorKind::Structure` |
| `P051234567Q` | `null` |
| `§123456789Z` | `ErrorKind::Characters` |

## Format

Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or other entity), nine digits and a final letter whose algorithm is not published. Not the same as the national ID number or Maisha Namba.

## Validation rules

Eleven characters: A for an individual (P for a company or other entity), nine digits and a final letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's algorithm is not published, so the shape is checked.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `ErrorKind::Characters` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§123456789Z` |
| `ErrorKind::Length` | too few or too many characters once separators are removed | `A12345678Z` |
| `ErrorKind::Structure` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `B123456789Z` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `KenyaKraPersonalIdentificationNumber::validate(string $value): ?ErrorKind` | Check a value; on failure, name the rule it broke. |
| `KenyaKraPersonalIdentificationNumber::isValid(string $value): bool` | Check a value when only yes or no matters. |
| `KenyaKraPersonalIdentificationNumber::compact(string $value): string` | The normalized form that is validated and stored. |
| `KenyaKraPersonalIdentificationNumber` | A validated value: `parse` (throws), `tryParse` (returns `null`), `value`, `__toString`, `equals`, `jsonSerialize`. |
| `ErrorKind` | A string-backed enum: `Characters`, `Length`, `Checksum`, `Date`, `Structure`; `description()` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind()` names the rule. Extends `InvalidArgumentException`. |

Every method takes a `string` under `declare(strict_types=1)`; a non-string is a `TypeError`, not invalid data. Full documentation is in the PHPDoc comments.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the PHPDoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** `declare(strict_types=1)` in every file; checked by PHPStan at its highest level; the class is final and immutable.
- **Bytes, like Rust.** PHP strings are bytes, as Rust's are, so the validator reads them byte by byte with ASCII-only tests; no `mbstring` needed.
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
composer install
vendor/bin/phpunit   # unit tests, worked examples and the README examples
```

## References

- [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)
- [Specification](spec/index.md)
- Lily Design System `kenya-kra-personal-identification-number-input` and `kenya-kra-personal-identification-number-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
