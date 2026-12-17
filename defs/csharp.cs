// ==== kenya-kra-personal-identification-number
private static E? ValidateCompact(string s)
{
    // Only digits and upper-case letters may appear.
    if (!IsUpperAlnum(s))
    {
        return E.Characters;
    }
    // A KRA PIN is exactly eleven characters.
    if (s.Length != 11)
    {
        return E.Length;
    }
    // Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
    // letter; anything else is Structure.
    return s[0] is 'A' or 'P' && IsDigits(s[1..10]) && s[10] is >= 'A' and <= 'Z' ? null : E.Structure;
}
// TESTS
/// <summary>Covers worked cases.</summary>
[Fact]
public void CoversWorkedCases()
{
    Assert.Equal(E.Length, Id.Validate("A12345678Z"));
    Assert.Equal(E.Structure, Id.Validate("B123456789Z"));
    Assert.Equal(E.Structure, Id.Validate("A1234567890"));
    Assert.Null(Id.Validate("P051234567Q"));
}
