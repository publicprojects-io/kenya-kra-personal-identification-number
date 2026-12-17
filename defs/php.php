// ==== kenya-kra-personal-identification-number
private static function validateCompact(string $s): ?ErrorKind
{
    // Only digits and upper-case letters may appear.
    if (!self::isUpperAlnum($s)) {
        return ErrorKind::Characters;
    }
    // A KRA PIN is exactly eleven characters.
    if (strlen($s) !== 11) {
        return ErrorKind::Length;
    }
    // Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
    // letter; anything else is Structure.
    if (in_array($s[0], ['A', 'P'], true) && self::isDigits(substr($s, 1, 9)) && self::isUpper($s[10])) {
        return null;
    }
    return ErrorKind::Structure;
}
// TESTS
public function testCoversWorkedCases(): void
{
    $this->expect('A12345678Z', ErrorKind::Length);
    $this->expect('B123456789Z', ErrorKind::Structure);
    $this->expect('A1234567890', ErrorKind::Structure);
    $this->expect('P051234567Q', null);
}
