"""The README's code examples, run as tests so that the README cannot drift from the code.

Generated from the same snippets as the README.
"""

from __future__ import annotations

from publicprojects_kenya_kra_personal_identification_number import (
    ErrorKind,
    IdentifierError,
    KenyaKraPersonalIdentificationNumber,
    compact,
    is_valid,
    validate,
)


def test_tutorial_1() -> None:
    """README: 1. Validate what the user typed"""
    typed = "A123456789Z"
    if validate(typed) is None:
        # Accept the value.
        pass
    assert is_valid(typed)


def test_tutorial_2() -> None:
    """README: 2. Tell the user what is wrong"""
    messages = {
        ErrorKind.CHARACTERS: "This number contains characters that are not allowed.",
        ErrorKind.LENGTH: "This number has the wrong number of characters.",
        ErrorKind.CHECKSUM: "This number looks mistyped: its check digit does not match.",
        ErrorKind.DATE: "The date of birth in this number is not a real date.",
        ErrorKind.STRUCTURE: "This number does not follow the issuing rules.",
    }

    error = validate("\u00a7123456789Z")
    assert error is not None
    assert messages[error] == "This number contains characters that are not allowed."


def test_tutorial_3() -> None:
    """README: 3. Keep the validated value"""
    number = KenyaKraPersonalIdentificationNumber.parse("A123456789Z")
    assert number.value == "A123456789Z"
    assert str(number) == "A123456789Z"
    assert f"stored {len(number.value)} characters" == "stored 11 characters"


def test_tutorial_4() -> None:
    """README: 4. Normalize before storing"""
    assert compact("A123456789Z") == "A123456789Z"


def test_tutorial_5() -> None:
    """README: 5. Check many values at once"""
    inputs = ["A123456789Z", "\u00a7123456789Z", ""]
    accepted = [value for value in inputs if is_valid(value)]
    assert accepted == ["A123456789Z"]

    problems = sum(1 for value in inputs if validate(value) is not None)
    assert problems == 2


def test_tutorial_6() -> None:
    """README: 6. Catch an invalid value"""
    try:
        KenyaKraPersonalIdentificationNumber.parse("\u00a7123456789Z")
    except IdentifierError as error:
        assert error.kind is ErrorKind.CHARACTERS
        assert str(error) == ErrorKind.CHARACTERS.description
    else:
        raise AssertionError("expected IdentifierError")

    assert KenyaKraPersonalIdentificationNumber.try_parse("\u00a7123456789Z") is None
