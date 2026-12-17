// ==== kenya-kra-personal-identification-number
private func validateCompact(_ s: [UInt8]) -> ErrorKind? {
    // Only digits and upper-case letters may appear.
    if !isUpperAlnum(s) {
        return .characters
    }
    // A KRA PIN is exactly eleven characters.
    if s.count != 11 {
        return .length
    }
    // Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
    // letter; anything else is Structure.
    if (s[0] == UInt8(ascii: "A") || s[0] == UInt8(ascii: "P")) && isDigits(s[1..<10]) && isUpper(s[10...]) {
        return nil
    }
    return .structure
}
// TESTS
func testCoversWorkedCases() {
    expect("A12345678Z", .length)
    expect("B123456789Z", .structure)
    expect("A1234567890", .structure)
    expect("P051234567Q", nil)
}
