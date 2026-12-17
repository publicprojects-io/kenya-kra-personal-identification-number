// ==== kenya-kra-personal-identification-number
func validateCompact(s string) ErrorKind {
	// Only digits and upper-case letters may appear.
	if !isUpperAlnum(s) {
		return Characters
	}
	// A KRA PIN is exactly eleven characters.
	if len(s) != 11 {
		return Length
	}
	// Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
	// letter; anything else is Structure.
	if (s[0] == 'A' || s[0] == 'P') && isDigits(s[1:10]) && s[10] >= 'A' && s[10] <= 'Z' {
		return none
	}
	return Structure
}
// TESTS
func TestCoversWorkedCases(t *testing.T) {
	expect(t, "A12345678Z", Length)
	expect(t, "B123456789Z", Structure)
	expect(t, "A1234567890", Structure)
	expect(t, "P051234567Q", none)
}
