// ==== kenya-kra-personal-identification-number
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
// TESTS
@Test
fun coversWorkedCases() {
    expect("A12345678Z", ErrorKind.LENGTH)
    expect("B123456789Z", ErrorKind.STRUCTURE)
    expect("A1234567890", ErrorKind.STRUCTURE)
    expect("P051234567Q", null)
}
