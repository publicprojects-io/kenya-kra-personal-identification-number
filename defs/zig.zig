// ==== kenya-kra-personal-identification-number
/// The longest compact form a valid value can have.
const max_compact_length: usize = 11;

fn validateCompact(s: []const u8) ?ErrorKind {
    // Only digits and upper-case letters may appear.
    if (!isUpperAlnum(s)) return .characters;
    // A KRA PIN is exactly eleven characters.
    if (s.len != 11) return .length;
    // Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
    // letter; anything else is Structure.
    if ((s[0] == 'A' or s[0] == 'P') and isDigits(s[1..10]) and isAsciiUpper(s[10])) return null;
    return .structure;
}
// TESTS
test "covers_worked_cases" {
    try expect("A12345678Z", .length);
    try expect("B123456789Z", .structure);
    try expect("A1234567890", .structure);
    try expect("P051234567Q", null);
}
