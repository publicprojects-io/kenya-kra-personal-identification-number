# frozen_string_literal: true

# The README's code examples, run as tests so that the README cannot drift from the code. Each
# line "expression # => value" in the README is an assertion here. Generated from the same
# snippets as the README.

require "minitest/autorun"
require "publicprojects/kenya_kra_personal_identification_number"

class TestKenyaKraPersonalIdentificationNumberReadme < Minitest::Test
  # README: Quick start.
  def test_quick_start
    # A well-formed value passes.
    assert_nil(PublicProjects::KenyaKraPersonalIdentificationNumber.validate("A123456789Z"))
    assert_equal(true, PublicProjects::KenyaKraPersonalIdentificationNumber.valid?("A123456789Z"))

    # A malformed value fails with the rule it broke.
    assert_equal(:characters, PublicProjects::KenyaKraPersonalIdentificationNumber.validate("\u{a7}123456789Z"))
  end

  # README: 1. Validate what the user typed.
  def test_tutorial_1
    typed = "A123456789Z"
    assert_nil(PublicProjects::KenyaKraPersonalIdentificationNumber.validate(typed))
    assert_equal(true, PublicProjects::KenyaKraPersonalIdentificationNumber.valid?(typed))
  end

  # README: 2. Tell the user what is wrong.
  def test_tutorial_2
    messages = {
      characters: "This number contains characters that are not allowed.",
      length: "This number has the wrong number of characters.",
      checksum: "This number looks mistyped: its check digit does not match.",
      date: "The date of birth in this number is not a real date.",
      structure: "This number does not follow the issuing rules."
    }

    error = PublicProjects::KenyaKraPersonalIdentificationNumber.validate("\u{a7}123456789Z")
    assert_equal(:characters, error)
    assert_equal("This number contains characters that are not allowed.", messages.fetch(error))
  end

  # README: 3. Keep the validated value.
  def test_tutorial_3
    number = PublicProjects::KenyaKraPersonalIdentificationNumber::Identifier.parse("A123456789Z")
    assert_equal("A123456789Z", number.value)
    assert_equal("A123456789Z", number.to_s)
    assert_equal("stored 11 characters", "stored #{number.value.length} characters")
  end

  # README: 4. Normalize before storing.
  def test_tutorial_4
    assert_equal("A123456789Z", PublicProjects::KenyaKraPersonalIdentificationNumber.compact("A123456789Z"))
  end

  # README: 5. Check many values at once.
  def test_tutorial_5
    inputs = ["A123456789Z", "\u{a7}123456789Z", ""]
    assert_equal(["A123456789Z"], inputs.select { |value| PublicProjects::KenyaKraPersonalIdentificationNumber.valid?(value) })
    assert_equal(2, inputs.count { |value| PublicProjects::KenyaKraPersonalIdentificationNumber.validate(value) })
  end

  # README: 6. Catch an invalid value.
  def test_tutorial_6
    error =
      begin
        PublicProjects::KenyaKraPersonalIdentificationNumber::Identifier.parse("\u{a7}123456789Z")
      rescue PublicProjects::KenyaKraPersonalIdentificationNumber::Error => e
        e
      end
    assert_equal(:characters, error.kind)
    assert_equal("characters that cannot appear in this identifier", error.message)
    assert_equal("characters that cannot appear in this identifier", PublicProjects::KenyaKraPersonalIdentificationNumber.describe(:characters))

    assert_nil(PublicProjects::KenyaKraPersonalIdentificationNumber::Identifier.try_parse("\u{a7}123456789Z"))
  end
end
