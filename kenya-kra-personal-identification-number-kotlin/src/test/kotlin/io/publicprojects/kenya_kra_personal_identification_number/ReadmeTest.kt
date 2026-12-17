// The README's code examples, run as tests so that the README cannot drift from the code.
// Generated from the same snippets as the README.
package io.publicprojects.kenya_kra_personal_identification_number

import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertNull
import kotlin.test.assertTrue

class ReadmeTest {
    /** README: 1. Validate what the user typed */
    @Test
    fun tutorial1() {
        val typed = "A123456789Z"
        if (KenyaKraPersonalIdentificationNumber.validate(typed) == null) {
            // Accept the value.
        }
        assertTrue(KenyaKraPersonalIdentificationNumber.isValid(typed))
    }

    /** README: 2. Tell the user what is wrong */
    @Test
    fun tutorial2() {
        fun message(error: ErrorKind): String = when (error) {
            ErrorKind.CHARACTERS -> "This number contains characters that are not allowed."
            ErrorKind.LENGTH -> "This number has the wrong number of characters."
            ErrorKind.CHECKSUM -> "This number looks mistyped: its check digit does not match."
            ErrorKind.DATE -> "The date of birth in this number is not a real date."
            ErrorKind.STRUCTURE -> "This number does not follow the issuing rules."
        }

        val error = KenyaKraPersonalIdentificationNumber.validate("\u00a7123456789Z")
        assertEquals("This number contains characters that are not allowed.", error?.let { message(it) })
    }

    /** README: 3. Keep the validated value */
    @Test
    fun tutorial3() {
        val id = KenyaKraPersonalIdentificationNumber.parse("A123456789Z")
        assertEquals("A123456789Z", id.value)
        assertEquals("stored 11 characters", "stored ${id.value.length} characters")
    }

    /** README: 4. Normalize before storing */
    @Test
    fun tutorial4() {
        assertEquals("A123456789Z", KenyaKraPersonalIdentificationNumber.compact("A123456789Z"))
    }

    /** README: 5. Check many values at once */
    @Test
    fun tutorial5() {
        val inputs = listOf("A123456789Z", "\u00a7123456789Z", "")
        val accepted = inputs.filter { KenyaKraPersonalIdentificationNumber.isValid(it) }
        assertEquals(listOf("A123456789Z"), accepted)

        val problems = inputs.mapNotNull { KenyaKraPersonalIdentificationNumber.validate(it) }
        assertEquals(2, problems.size)
    }

    /** README: 6. Catch an invalid value */
    @Test
    fun tutorial6() {
        val thrown = assertFailsWith<IdentifierException> { KenyaKraPersonalIdentificationNumber.parse("\u00a7123456789Z") }
        assertEquals(ErrorKind.CHARACTERS, thrown.kind)
        assertNull(KenyaKraPersonalIdentificationNumber.parseOrNull("\u00a7123456789Z"))
    }
}
