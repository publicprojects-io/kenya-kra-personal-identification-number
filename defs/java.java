// ==== kenya-kra-personal-identification-number
private static ErrorKind validateCompact(String s) {
    // Only digits and upper-case letters may appear.
    if (!isUpperAlnum(s)) {
        return ErrorKind.CHARACTERS;
    }
    // A KRA PIN is exactly eleven characters.
    if (s.length() != 11) {
        return ErrorKind.LENGTH;
    }
    // Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
    // letter; anything else is Structure.
    char first = s.charAt(0);
    char last = s.charAt(10);
    if ((first == 'A' || first == 'P') && isDigits(s.substring(1, 10)) && last >= 'A' && last <= 'Z') {
        return null;
    }
    return ErrorKind.STRUCTURE;
}
// TESTS
@Test
void coversWorkedCases() {
    expect("A12345678Z", ErrorKind.LENGTH);
    expect("B123456789Z", ErrorKind.STRUCTURE);
    expect("A1234567890", ErrorKind.STRUCTURE);
    expect("P051234567Q", null);
}
