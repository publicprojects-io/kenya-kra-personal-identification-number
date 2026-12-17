# ==== kenya-kra-personal-identification-number
def _validate_compact(s: str) -> ErrorKind | None:
    # Only digits and upper-case letters may appear.
    if not _is_upper_alnum(s):
        return ErrorKind.CHARACTERS
    # A KRA PIN is exactly eleven characters.
    if len(s) != 11:
        return ErrorKind.LENGTH
    # Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
    # letter; anything else is Structure.
    if s[0] in ("A", "P") and _is_digits(s[1:10]) and "A" <= s[10] <= "Z":
        return None
    return ErrorKind.STRUCTURE
# TESTS
def test_covers_worked_cases() -> None:
    expect("A12345678Z", ErrorKind.LENGTH)
    expect("B123456789Z", ErrorKind.STRUCTURE)
    expect("A1234567890", ErrorKind.STRUCTURE)
    expect("P051234567Q", None)
