// ==== kenya-kra-personal-identification-number
// EXAMPLE: "A123456789Z"
/// Eleven characters: A for an individual (P for a company or other entity), nine digits and a
/// final letter, the Kenya Revenue Authority personal identification number (PIN). The final
/// letter's algorithm is not published, so the shape is checked.
fn validate_compact(s: &str) -> Result<(), E> {
    // Only digits and upper-case letters may appear.
    if !is_upper_alnum(s) {
        return Err(E::Characters);
    }
    // A KRA PIN is exactly eleven characters.
    if s.len() != 11 {
        return Err(E::Length);
    }
    // Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
    // letter; anything else is Structure.
    let b = s.as_bytes();
    if matches!(b[0], b'A' | b'P') && is_digits(&s[1..10]) && b[10].is_ascii_uppercase() {
        Ok(())
    } else {
        Err(E::Structure)
    }
}
// TESTS
#[test]
fn covers_worked_cases() {
    assert_eq!(validate("A12345678Z"), Err(E::Length));
    assert_eq!(validate("B123456789Z"), Err(E::Structure));
    assert_eq!(validate("A1234567890"), Err(E::Structure));
    assert_eq!(validate("P051234567Q"), Ok(()));
}
