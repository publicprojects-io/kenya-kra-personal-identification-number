// ==== kenya-kra-personal-identification-number
inline std::optional<error_kind> validate_compact(std::string_view s) {
    // Only digits and upper-case letters may appear.
    if (!is_upper_alnum(s)) {
        return error_kind::characters;
    }
    // A KRA PIN is exactly eleven characters.
    if (s.size() != 11) {
        return error_kind::length;
    }
    // Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
    // letter; anything else is Structure.
    if ((s[0] == 'A' || s[0] == 'P') && is_digits(s.substr(1, 9)) && is_ascii_upper(s[10])) {
        return std::nullopt;
    }
    return error_kind::structure;
}
// TESTS
void test_covers_worked_cases() {
    expect("A12345678Z", error_kind::length);
    expect("B123456789Z", error_kind::structure);
    expect("A1234567890", error_kind::structure);
    expect("P051234567Q", std::nullopt);
}
