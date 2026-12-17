# kenya-kra-personal-identification-number-with-java

Validate the **KRA Personal Identification Number (PIN)** of **Kenya** in Java.

- No runtime dependencies.
- One function to check a value, one type to carry a checked value.
- Every error names the rule that failed.
- Rules and worked examples are written down in a [specification](spec/index.md).
- The Java twin of the Rust crate [`kenya-kra-personal-identification-number`](https://github.com/publicprojects-io/kenya-kra-personal-identification-number/tree/main/implementations/rust): same rules, same results.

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

Maven:

```xml
<dependency>
  <groupId>io.publicprojects</groupId>
  <artifactId>kenya-kra-personal-identification-number-with-java</artifactId>
  <version>0.1.1</version>
</dependency>
```

Gradle:

```kotlin
implementation("io.publicprojects:kenya-kra-personal-identification-number-with-java:0.1.1")
```

The package needs Java 17 or later. Its Java package is `io.publicprojects.kenya_kra_personal_identification_number` (the JPMS module has the same name), so it can be used alongside the other identifier packages of this family.

## Quick start

```java
import io.publicprojects.kenya_kra_personal_identification_number.KenyaKraPersonalIdentificationNumber;

// A well-formed value passes.
KenyaKraPersonalIdentificationNumber.validate("A123456789Z"); // Optional.empty
KenyaKraPersonalIdentificationNumber.isValid("A123456789Z"); // true

// A malformed value fails with the rule it broke.
KenyaKraPersonalIdentificationNumber.validate("\u00a7123456789Z"); // Optional[CHARACTERS]
```

## Tutorial

### 1. Validate what the user typed

```java
import io.publicprojects.kenya_kra_personal_identification_number.KenyaKraPersonalIdentificationNumber;
import io.publicprojects.kenya_kra_personal_identification_number.ErrorKind;
import io.publicprojects.kenya_kra_personal_identification_number.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

String typed = "A123456789Z";
if (KenyaKraPersonalIdentificationNumber.validate(typed).isEmpty()) {
    // Accept the value.
}
assertTrue(KenyaKraPersonalIdentificationNumber.isValid(typed));
```

### 2. Tell the user what is wrong

```java
import io.publicprojects.kenya_kra_personal_identification_number.KenyaKraPersonalIdentificationNumber;
import io.publicprojects.kenya_kra_personal_identification_number.ErrorKind;
import io.publicprojects.kenya_kra_personal_identification_number.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

java.util.function.Function<ErrorKind, String> message = error -> switch (error) {
        case CHARACTERS -> "This number contains characters that are not allowed.";
        case LENGTH -> "This number has the wrong number of characters.";
        case CHECKSUM -> "This number looks mistyped: its check digit does not match.";
        case DATE -> "The date of birth in this number is not a real date.";
        case STRUCTURE -> "This number does not follow the issuing rules.";
};

Optional<ErrorKind> error = KenyaKraPersonalIdentificationNumber.validate("\u00a7123456789Z");
assertEquals("This number contains characters that are not allowed.", error.map(message).orElse(""));
```

### 3. Keep the validated value

```java
import io.publicprojects.kenya_kra_personal_identification_number.KenyaKraPersonalIdentificationNumber;
import io.publicprojects.kenya_kra_personal_identification_number.ErrorKind;
import io.publicprojects.kenya_kra_personal_identification_number.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

KenyaKraPersonalIdentificationNumber id = KenyaKraPersonalIdentificationNumber.parse("A123456789Z");
assertEquals("A123456789Z", id.value());
assertEquals("stored 11 characters", "stored " + id.value().length() + " characters");
```

### 4. Normalize before storing

```java
import io.publicprojects.kenya_kra_personal_identification_number.KenyaKraPersonalIdentificationNumber;
import io.publicprojects.kenya_kra_personal_identification_number.ErrorKind;
import io.publicprojects.kenya_kra_personal_identification_number.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

assertEquals("A123456789Z", KenyaKraPersonalIdentificationNumber.compact("A123456789Z"));
```

### 5. Check many values at once

```java
import io.publicprojects.kenya_kra_personal_identification_number.KenyaKraPersonalIdentificationNumber;
import io.publicprojects.kenya_kra_personal_identification_number.ErrorKind;
import io.publicprojects.kenya_kra_personal_identification_number.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

List<String> inputs = List.of("A123456789Z", "\u00a7123456789Z", "");
List<String> accepted = inputs.stream().filter(KenyaKraPersonalIdentificationNumber::isValid).toList();
assertEquals(List.of("A123456789Z"), accepted);

long problems = inputs.stream().map(KenyaKraPersonalIdentificationNumber::validate).filter(Optional::isPresent).count();
assertEquals(2, problems);
```

### 6. Catch an invalid value

```java
import io.publicprojects.kenya_kra_personal_identification_number.KenyaKraPersonalIdentificationNumber;
import io.publicprojects.kenya_kra_personal_identification_number.ErrorKind;
import io.publicprojects.kenya_kra_personal_identification_number.IdentifierException;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

IdentifierException thrown = assertThrows(IdentifierException.class, () -> KenyaKraPersonalIdentificationNumber.parse("\u00a7123456789Z"));
assertEquals(ErrorKind.CHARACTERS, thrown.kind());
assertTrue(KenyaKraPersonalIdentificationNumber.tryParse("\u00a7123456789Z").isEmpty());
```

## Examples

Every row below is a test in this package.

| Input | Result |
|---|---|
| `A123456789Z` | `Optional.empty()` |
| `A12345678Z` | `Optional.of(ErrorKind.LENGTH)` |
| `B123456789Z` | `Optional.of(ErrorKind.STRUCTURE)` |
| `A1234567890` | `Optional.of(ErrorKind.STRUCTURE)` |
| `P051234567Q` | `Optional.empty()` |
| `§123456789Z` | `Optional.of(ErrorKind.CHARACTERS)` |

## Format

Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or other entity), nine digits and a final letter whose algorithm is not published. Not the same as the national ID number or Maisha Namba.

## Validation rules

Eleven characters: A for an individual (P for a company or other entity), nine digits and a final letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's algorithm is not published, so the shape is checked.

The rules run in order, and the first one broken is reported:

| Kind | Meaning for this identifier | Example input |
|---|---|---|
| `ErrorKind.CHARACTERS` | a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol | `§123456789Z` |
| `ErrorKind.LENGTH` | too few or too many characters once separators are removed | `A12345678Z` |
| `ErrorKind.STRUCTURE` | a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued | `B123456789Z` |

Nothing is repaired: a value is never trimmed, padded, re-cased or guessed. A value that breaks a
rule is reported, so the person who typed it can correct it.

## API

| Item | Purpose |
|---|---|
| `KenyaKraPersonalIdentificationNumber.validate(String) : Optional<ErrorKind>` | Check a value; on failure, name the rule it broke. |
| `KenyaKraPersonalIdentificationNumber.isValid(String) : boolean` | Check a value when only yes or no matters. |
| `KenyaKraPersonalIdentificationNumber.compact(String) : String` | The normalized form that is validated and stored. |
| `KenyaKraPersonalIdentificationNumber` | A validated value: `parse` (throws), `tryParse` (returns `Optional`), `value`, `toString`, `equals`, `hashCode`, `compareTo`. |
| `ErrorKind` | `CHARACTERS`, `LENGTH`, `CHECKSUM`, `DATE`, `STRUCTURE`; `description()` gives a fixed description. |
| `IdentifierException` | Thrown by `parse`; `kind()` names the rule. Extends `IllegalArgumentException`. |

A null string is a programming error, not invalid data: every method throws `NullPointerException` for it. Full documentation is in the Javadoc.

## Design

- **Specification first.** [spec/index.md](spec/index.md) is the contract. A change to a rule
  changes the spec, the code, the Javadoc and the tests together.
- **Report, never repair.** Invalid input is reported, not corrected.
- **Total.** Validation returns for every string, including empty strings and any Unicode. A
  test feeds it multi-byte characters at every position.
- **Standalone.** No runtime dependencies, and no code shared with the other identifier
  packages in its family: it carries its own copy of every helper it uses.
- **Strict.** Compiled with `-Xlint:all -Werror`; the class is final and immutable.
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
mvn verify        # compile with all lint warnings as errors, then run the tests
mvn javadoc:javadoc
```

## References

- [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)
- [Specification](spec/index.md)
- Lily Design System `kenya-kra-personal-identification-number-input` and `kenya-kra-personal-identification-number-view` components, whose documented format
  and validator this package follows.

## License

MIT, Apache-2.0, BSD-3-Clause, GPL-2.0-only, GPL-3.0-only, OGL-UK-3.0, CC-BY-SA-4.0; see [LICENSE.md](LICENSE.md).
