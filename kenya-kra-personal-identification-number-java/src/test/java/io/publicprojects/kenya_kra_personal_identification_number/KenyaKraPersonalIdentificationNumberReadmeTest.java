// The README's code examples, run as tests so that the README cannot drift from the code.
// Generated from the same snippets as the README.
package io.publicprojects.kenya_kra_personal_identification_number;

import static org.junit.jupiter.api.Assertions.*;

import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;

class KenyaKraPersonalIdentificationNumberReadmeTest {
    /** README: 1. Validate what the user typed */
    @Test
    void tutorial1() {
        String typed = "A123456789Z";
        if (KenyaKraPersonalIdentificationNumber.validate(typed).isEmpty()) {
            // Accept the value.
        }
        assertTrue(KenyaKraPersonalIdentificationNumber.isValid(typed));
    }

    /** README: 2. Tell the user what is wrong */
    @Test
    void tutorial2() {
        java.util.function.Function<ErrorKind, String> message = error -> switch (error) {
                case CHARACTERS -> "This number contains characters that are not allowed.";
                case LENGTH -> "This number has the wrong number of characters.";
                case CHECKSUM -> "This number looks mistyped: its check digit does not match.";
                case DATE -> "The date of birth in this number is not a real date.";
                case STRUCTURE -> "This number does not follow the issuing rules.";
        };

        Optional<ErrorKind> error = KenyaKraPersonalIdentificationNumber.validate("\u00a7123456789Z");
        assertEquals("This number contains characters that are not allowed.", error.map(message).orElse(""));
    }

    /** README: 3. Keep the validated value */
    @Test
    void tutorial3() {
        KenyaKraPersonalIdentificationNumber id = KenyaKraPersonalIdentificationNumber.parse("A123456789Z");
        assertEquals("A123456789Z", id.value());
        assertEquals("stored 11 characters", "stored " + id.value().length() + " characters");
    }

    /** README: 4. Normalize before storing */
    @Test
    void tutorial4() {
        assertEquals("A123456789Z", KenyaKraPersonalIdentificationNumber.compact("A123456789Z"));
    }

    /** README: 5. Check many values at once */
    @Test
    void tutorial5() {
        List<String> inputs = List.of("A123456789Z", "\u00a7123456789Z", "");
        List<String> accepted = inputs.stream().filter(KenyaKraPersonalIdentificationNumber::isValid).toList();
        assertEquals(List.of("A123456789Z"), accepted);

        long problems = inputs.stream().map(KenyaKraPersonalIdentificationNumber::validate).filter(Optional::isPresent).count();
        assertEquals(2, problems);
    }

    /** README: 6. Catch an invalid value */
    @Test
    void tutorial6() {
        IdentifierException thrown = assertThrows(IdentifierException.class, () -> KenyaKraPersonalIdentificationNumber.parse("\u00a7123456789Z"));
        assertEquals(ErrorKind.CHARACTERS, thrown.kind());
        assertTrue(KenyaKraPersonalIdentificationNumber.tryParse("\u00a7123456789Z").isEmpty());
    }
}
