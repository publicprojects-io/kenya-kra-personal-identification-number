// ==== kenya-kra-personal-identification-number
function validateCompact(s) {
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
    assert.deepEqual(validate("A12345678Z"), { valid: false, error: "Length" });
    assert.deepEqual(validate("B123456789Z"), { valid: false, error: "Structure" });
    assert.deepEqual(validate("A1234567890"), { valid: false, error: "Structure" });
    assert.deepEqual(validate("P051234567Q"), { valid: true });
});
