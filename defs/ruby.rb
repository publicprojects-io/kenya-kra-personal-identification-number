# ==== kenya-kra-personal-identification-number
def validate_compact(s)
  # Only digits and upper-case letters may appear.
  return :characters unless is_upper_alnum(s)
  # A KRA PIN is exactly eleven characters.
  return :length if s.length != 11

  # Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
  # letter; anything else is Structure.
  %w[A P].include?(s[0]) && is_digits(s[1...10]) && is_upper(s[10]) ? nil : :structure
end
# TESTS
def test_covers_worked_cases
  assert_kind "A12345678Z", :length
  assert_kind "B123456789Z", :structure
  assert_kind "A1234567890", :structure
  assert_kind "P051234567Q", nil
end
