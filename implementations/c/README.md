# kenya-kra-personal-identification-number-with-c

Validate the **KRA Personal Identification Number (PIN)** of **Kenya** in C.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The C twin of the Rust crate [`kenya-kra-personal-identification-number`](https://github.com/publicprojects-io/kenya-kra-personal-identification-number/tree/main/implementations/rust): same rules, same results.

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

Copy `include/kenya_kra_personal_identification_number.h` and `src/kenya_kra_personal_identification_number.c` into your project, or build the static library:

```sh
make            # build/libkenya_kra_personal_identification_number.a
make test       # unit tests, worked examples, README examples, and a sanitizer run
```

or with CMake:

```sh
cmake -S . -B build/cmake && cmake --build build/cmake && ctest --test-dir build/cmake
```

The library needs a C11 compiler and nothing else: no allocation in the common case, no global state, no locale. Include it as `#include "kenya_kra_personal_identification_number.h"`.

## Quick start

```c
#include "kenya_kra_personal_identification_number.h"

/* A well-formed value passes. */
kenya_kra_personal_identification_number_validate("A123456789Z"); /* KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK */
kenya_kra_personal_identification_number_is_valid("A123456789Z"); /* true */

/* A malformed value fails with the rule it broke. */
kenya_kra_personal_identification_number_validate("§123456789Z"); /* KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS */
```

## Tutorial

### 1. Validate what the user typed

```c
#include <assert.h>
#include "kenya_kra_personal_identification_number.h"

void example_validate(void) {
    const char *typed = "A123456789Z";
    if (kenya_kra_personal_identification_number_validate(typed) == KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK) {
        /* Accept the value. */
    }
    assert(kenya_kra_personal_identification_number_is_valid(typed));
}
```

### 2. Tell the user what is wrong

```c
#include <assert.h>
#include <string.h>
#include "kenya_kra_personal_identification_number.h"

static const char *message(kenya_kra_personal_identification_number_result result) {
    switch (result) {
    case KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK:
        return "";
    case KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS:
        return "This number contains characters that are not allowed.";
    case KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_LENGTH:
        return "This number has the wrong number of characters.";
    case KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHECKSUM:
        return "This number looks mistyped: its check digit does not match.";
    case KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_DATE:
        return "The date of birth in this number is not a real date.";
    case KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE:
        return "This number does not follow the issuing rules.";
    }
    return "This number is not valid.";
}

void example_message(void) {
    assert(strcmp(message(kenya_kra_personal_identification_number_validate("§123456789Z")), "This number contains characters that are not allowed.") == 0);
}
```

### 3. Keep the validated value

```c
#include <assert.h>
#include <string.h>
#include "kenya_kra_personal_identification_number.h"

void example_parse(void) {
    kenya_kra_personal_identification_number_value id;
    if (kenya_kra_personal_identification_number_parse("A123456789Z", &id) == KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK) {
        /* id.compact holds the compact form, ready to store. */
        assert(strcmp(id.compact, "A123456789Z") == 0);
    }
}
```

### 4. Normalize before storing

```c
#include <assert.h>
#include <string.h>
#include "kenya_kra_personal_identification_number.h"

void example_compact(void) {
    char out[64];
    /* Returns the length the compact form needs, like snprintf. */
    size_t needed = kenya_kra_personal_identification_number_compact("A123456789Z", out, sizeof out);
    assert(needed < sizeof out);
    assert(strcmp(out, "A123456789Z") == 0);
}
```

### 5. Check many values at once

```c
#include <assert.h>
#include "kenya_kra_personal_identification_number.h"

void example_many(void) {
    const char *inputs[] = {"A123456789Z", "§123456789Z", ""};
    size_t accepted = 0;
    size_t problems = 0;
    for (size_t i = 0; i < sizeof inputs / sizeof inputs[0]; i++) {
        if (kenya_kra_personal_identification_number_is_valid(inputs[i])) {
            accepted++;
        } else {
            problems++;
        }
    }
    assert(accepted == 1 && problems == 2);
}
```

### 6. Describe an invalid value

```c
#include <assert.h>
#include <string.h>
#include "kenya_kra_personal_identification_number.h"

void example_describe(void) {
    kenya_kra_personal_identification_number_result result = kenya_kra_personal_identification_number_validate("§123456789Z");
    assert(result == KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS);
    /* The description names the rule; it never contains any part of the input. */
    assert(strcmp(kenya_kra_personal_identification_number_describe(result), "characters that cannot appear in this identifier") == 0);
}
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `A123456789Z` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK` |
| `A12345678Z` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_LENGTH` |
| `B123456789Z` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE` |
| `A1234567890` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE` |
| `P051234567Q` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK` |
| `§123456789Z` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS` |

## Format

Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or other entity), nine digits and a final letter whose algorithm is not published. Not the same as the national ID number or Maisha Namba.

## Validation rules

Eleven characters: A for an individual (P for a company or other entity), nine digits and a final letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's algorithm is not published, so the shape is checked.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§123456789Z` |
| `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_LENGTH` | too few or too many characters once separators are removed | `A12345678Z` |
| `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `B123456789Z` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `kenya_kra_personal_identification_number_result kenya_kra_personal_identification_number_validate(const char *value)` | Check a value: `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK`, or the kind of the first rule it broke. |
| `bool kenya_kra_personal_identification_number_is_valid(const char *value)` | Check a value when only yes or no matters. |
| `size_t kenya_kra_personal_identification_number_compact(const char *value, char *out, size_t out_size)` | Write the normalized form that is validated and stored; returns the length it needs, like `snprintf`. |
| `kenya_kra_personal_identification_number_validate_n`, `kenya_kra_personal_identification_number_is_valid_n`, `kenya_kra_personal_identification_number_compact_n` | The same, for a string given by pointer and length (which may hold NUL bytes). |
| `kenya_kra_personal_identification_number_result kenya_kra_personal_identification_number_parse(const char *value, kenya_kra_personal_identification_number_value *out)` | Validate and keep the compact form in a `kenya_kra_personal_identification_number_value`. |
| `const char *kenya_kra_personal_identification_number_describe(kenya_kra_personal_identification_number_result result)` | A short description of the rule, which never contains any part of the input. |
| `kenya_kra_personal_identification_number_result` | `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_OK` (0), `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS`, `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_LENGTH`, `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHECKSUM`, `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_DATE`, `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_STRUCTURE`. |

Every function is total over NUL-terminated strings, of any length and any bytes, and never reads or writes out of bounds. A `NULL` value is rejected as `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_CHARACTERS` (and compacts to the empty string). Every public symbol starts with `kenya_kra_personal_identification_number_` or `KENYA_KRA_PERSONAL_IDENTIFICATION_NUMBER_`, so this library links together with the other libraries of its family. Full documentation is in the Doxygen comments of `include/kenya_kra_personal_identification_number.h`.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Doxygen comments and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Built with `-std=c11 -Wall -Wextra -Wpedantic -Werror -Wconversion -Wsign-conversion`, and tested under AddressSanitizer and UndefinedBehaviorSanitizer; byte-level ASCII tests, as the Rust crate's.
- **No allocation in the common case.** The compact form is built in a 256-byte stack buffer; only a compact form longer than that (far beyond any identifier) is built on the heap, so even a very long string gets exactly the Rust crate's answer.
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
make test    # unit tests, worked examples, README examples, sanitizer run
make clean
```

## References

- [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)
- [Specification](spec/index.md)
- Lily Design System `kenya-kra-personal-identification-number-input` and `kenya-kra-personal-identification-number-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
