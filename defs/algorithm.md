## Steps

The input `s` is the compact form of the value (see [Normalization](format.md#normalization)).

The final letter's algorithm is not published, so no checksum is applied; the shape is checked.

1. **Characters.** `is_upper_alnum(s)` must hold (non-empty, only ASCII digits and upper-case
   letters), else report `Characters`.
2. **Length.** `len(s)` must be 11, else report `Length` (`s` is ASCII after step 1).
3. **Layout.** `s[0]` must be `A` (individual) or `P` (company or other entity), `s[1..10]` all
   digits (`is_digits`) and `s[10]` an upper-case letter `A` to `Z`, else report `Structure`.
4. Accept.

## Pseudocode

```text
function validate_compact(s):
    if not is_upper_alnum(s):
        report Characters                                      # Characters
    if len(s) != 11:
        report Length                                          # Length
    if not (s[0] in {"A", "P"} and is_digits(s[1..10]) and "A" <= s[10] <= "Z"):
        report Structure                                       # Structure
    accept
```

## Notes

- Non-ASCII input and lower-case letters fail step 1, so they are always reported as
  `Characters`; so is the empty string. Length is measured after that check, when `s` is ASCII.
- `B123456789Z` (wrong first letter) and `A1234567890` (digit last) are `Structure`.
