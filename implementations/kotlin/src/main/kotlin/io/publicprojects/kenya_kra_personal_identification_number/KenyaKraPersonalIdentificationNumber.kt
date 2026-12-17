package io.publicprojects.kenya_kra_personal_identification_number

/**
 * A KRA Personal Identification Number (PIN) (Kenya) that has passed validate, held in its compact
 * form; its companion object holds the functions that validate one.
 *
 * Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or
 * other entity), nine digits and a final letter whose algorithm is not published. Not the same as
 * the national ID number or Maisha Namba.
 *
 * Eleven characters: A for an individual (P for a company or other entity), nine digits and a final
 * letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's
 * algorithm is not published, so the shape is checked.
 *
 * Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A value
 * that passes is well formed; it does not prove that the identifier was issued.
 *
 * The constructor is private: the only ways to make a value are [parse] and [parseOrNull], and
 * both validate first, so holding one proves the value is well formed. Equality uses the compact
 * form, so two spellings of the same identifier are equal. This is a plain class rather than a
 * value class so that Java callers see ordinary method names.
 *
 * This package is the Kotlin twin of the Rust crate `kenya-kra-personal-identification-number`:
 * same rules, same error kinds, same worked examples. The contract is in `spec/index.md`.
 *
 * ```kotlin
 * KenyaKraPersonalIdentificationNumber.validate("A123456789Z") // null
 * KenyaKraPersonalIdentificationNumber.parse("A123456789Z").value // "A123456789Z"
 * ```
 *
 * @property value The identifier in its [compact] form.
 */
class KenyaKraPersonalIdentificationNumber private constructor(val value: String) : Comparable<KenyaKraPersonalIdentificationNumber> {
    /** True when both hold the same compact form. */
    override fun equals(other: Any?): Boolean = other is KenyaKraPersonalIdentificationNumber && value == other.value

    override fun hashCode(): Int = value.hashCode()

    /** Orders by the compact form. */
    override fun compareTo(other: KenyaKraPersonalIdentificationNumber): Int = value.compareTo(other.value)

    /** The [compact] form, without separators. */
    override fun toString(): String = value

    companion object {
        /**
         * Validates a KRA Personal Identification Number (PIN) (Kenya). The value is first
         * reduced to its [compact] form; the rules then run in order and the first one broken is
         * returned. The errors this identifier can report, in that order:
         *
         * - [ErrorKind.CHARACTERS]: a character outside the identifier's alphabet, such as a letter
         *   where only digits belong, a lower-case letter, or a symbol.
         * - [ErrorKind.LENGTH]: too few or too many characters once separators are removed.
         * - [ErrorKind.STRUCTURE]: a rule of the scheme is broken, such as an unassigned prefix, a
         *   reserved block, a region code that does not exist, or a serial that is never issued.
         *
         * @param value the identifier as typed or stored, with or without separators
         * @return null when every rule passes, otherwise the first rule broken. A passing value is
         *     well formed; it is not proof that the identifier was issued.
         */
        @JvmStatic
        fun validate(value: String): ErrorKind? =
            // Separators are removed first, then the identifier's own rules run on what remains.
            validateCompact(compactUnchecked(value))

        /**
         * True when [validate] accepts the identifier.
         *
         * @param value the identifier as typed or stored
         */
        @JvmStatic
        fun isValid(value: String): Boolean = validate(value) == null

        /**
         * The identifier with its separators (space, dot, dash, slash) removed; nothing else is
         * touched.
         *
         * [validate] calls this first, and [KenyaKraPersonalIdentificationNumber] stores its
         * result. It never fails on a string: validation, not normalization, decides whether a
         * value is acceptable. Applying it twice gives the same result as applying it once.
         *
         * @param value the identifier as typed or stored
         * @return the compact form
         */
        @JvmStatic
        fun compact(value: String): String = compactUnchecked(value)

        /**
         * Validates the identifier and keeps its [compact] form.
         *
         * @param value the identifier as typed or stored
         * @return the validated identifier
         * @throws IdentifierException naming the first rule broken
         */
        @JvmStatic
        fun parse(value: String): KenyaKraPersonalIdentificationNumber {
            validate(value)?.let { throw IdentifierException(it) }
            return KenyaKraPersonalIdentificationNumber(compactUnchecked(value))
        }

        /**
         * Like [parse], but returns null instead of throwing for an invalid value.
         *
         * @param value the identifier as typed or stored
         * @return the validated identifier, or null
         */
        @JvmStatic
        fun parseOrNull(value: String): KenyaKraPersonalIdentificationNumber? = if (isValid(value)) KenyaKraPersonalIdentificationNumber(compactUnchecked(value)) else null

        // -------------------------------------------------------------------------------------
        // The validator. It receives the compact form and applies the scheme's rules in order,
        // returning the first rule broken, or null when every rule passes. It returns exactly
        // what the Rust crate's validator returns for the same input.

        private fun validateCompact(s: String): ErrorKind? {
            // Only digits and upper-case letters may appear.
            if (!isUpperAlnum(s)) {
                return ErrorKind.CHARACTERS
            }
            // A KRA PIN is exactly eleven characters.
            if (s.length != 11) {
                return ErrorKind.LENGTH
            }
            // Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
            // letter; anything else is Structure.
            return if ((s[0] == 'A' || s[0] == 'P') && isDigits(s.substring(1, 10)) && s[10] in 'A'..'Z') {
                null
            } else {
                ErrorKind.STRUCTURE
            }
        }

        /** Separators removed; see [compact]. */
        private fun compactUnchecked(value: String): String = stripSeparators(value)
    }
}

// ---------------------------------------------------------------------------------------------
// Private helpers. Each identifier package carries its own copy of the helpers it uses, so the
// packages share no code and have no dependencies beyond the Kotlin standard library.

/** The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched. */
private fun stripSeparators(value: String): String =
    value.filter { it != ' ' && it != '.' && it != '-' && it != '/' }

/** True when [s] is non-empty and every character is an ASCII digit. */
private fun isDigits(s: String): Boolean = s.isNotEmpty() && s.all { it in '0'..'9' }

/** True when [s] is non-empty and every character is an ASCII digit or upper-case letter. */
private fun isUpperAlnum(s: String): Boolean =
    s.isNotEmpty() && s.all { it in '0'..'9' || it in 'A'..'Z' }
