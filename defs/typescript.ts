// ==== kenya-kra-personal-identification-number
function validateCompact(s: string): ErrorKind | null {
    // Only digits and upper-case letters may appear.
    if (!isUpperAlnum(s)) return "Characters";
    // A KRA PIN is exactly eleven characters.
    if (s.length !== 11) return "Length";
    // Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
    // letter; anything else is Structure.
    return (s[0] === "A" || s[0] === "P") && isDigits(s.slice(1, 10)) && isUpper(s.slice(10))
        ? null
        : "Structure";
}
// TESTS
test("covers worked cases", () => {
    expect(validate("A12345678Z")).toEqual({ valid: false, error: "Length" });
    expect(validate("B123456789Z")).toEqual({ valid: false, error: "Structure" });
    expect(validate("A1234567890")).toEqual({ valid: false, error: "Structure" });
    expect(validate("P051234567Q")).toEqual({ valid: true });
});
