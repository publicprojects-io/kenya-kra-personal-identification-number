/**
 * Validate the KRA Personal Identification Number (PIN) of Kenya (KRA Personal Identification Number (PIN)).
 *
 * <p>Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or
 * other entity), nine digits and a final letter whose algorithm is not published. Not the same as
 * the national ID number or Maisha Namba.
 *
 * <p>Eleven characters: A for an individual (P for a company or other entity), nine digits and a final
 * letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's
 * algorithm is not published, so the shape is checked.
 *
 * <p>The rules are tried in order and the first one broken is reported:
 *
 * <ul>
 *   <li>{@link ErrorKind#CHARACTERS}: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.</li>
 *   <li>{@link ErrorKind#LENGTH}: too few or too many characters once separators are removed.</li>
 *   <li>{@link ErrorKind#STRUCTURE}: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.</li>
 * </ul>
 *
 * <p>Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A
 * value that passes is well formed; it does not prove that the identifier was issued.
 *
 * <p>This package is the Java twin of the Rust crate {@code kenya-kra-personal-identification-number}: same rules, same error
 * kinds, same worked examples. The contract is in {@code spec/index.md}.
 */
package io.publicprojects.kenya_kra_personal_identification_number;
