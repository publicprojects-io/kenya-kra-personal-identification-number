// ==== kenya-kra-personal-identification-number
static E validate_compact(const char *s, size_t n) {
    // Only digits and upper-case letters may appear.
    if (!is_upper_alnum(s, n)) {
        return E_CHARACTERS;
    }
    // A KRA PIN is exactly eleven characters.
    if (n != 11) {
        return E_LENGTH;
    }
    // Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
    // letter; anything else is Structure.
    if ((s[0] == 'A' || s[0] == 'P') && is_digits(s + 1, 9) && is_upper_letter(s[10])) {
        return E_OK;
    }
    return E_STRUCTURE;
}
// TESTS
static void test_covers_worked_cases(void) {
    expect("A12345678Z", E_LENGTH);
    expect("B123456789Z", E_STRUCTURE);
    expect("A1234567890", E_STRUCTURE);
    expect("P051234567Q", E_OK);
}
