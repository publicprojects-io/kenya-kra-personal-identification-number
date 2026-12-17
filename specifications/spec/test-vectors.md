---
title: "Test vectors: KRA Personal Identification Number (PIN) (Kenya)"
identifier: kenya-kra-personal-identification-number
version: 0.1.1
status: accepted
---

# Test vectors: KRA Personal Identification Number (PIN) (Kenya)

Every row is a test that an implementation MUST pass ([REQ-30](requirements.md#req-30),
[REQ-31](requirements.md#req-31)). The same vectors are in
[test-vectors.json](../test-vectors.json). Each comes from the reference implementation's
documentation and tests and is checked against it. Inputs are shown in backticks;
"(empty string)" is the empty string, and `\|` stands for a vertical bar.

## Worked examples

`Expected` is `Ok` (valid) or the error kind `validate(input)` reports. `Compact form` is
`compact(input)`.

| ID | Input | Expected | Compact form |
|---|---|---|---|
| <a id="tv-1"></a>TV-1 | `A123456789Z` | `Ok` | `A123456789Z` |
| <a id="tv-2"></a>TV-2 | `A12345678Z` | `Length` | `A12345678Z` |
| <a id="tv-3"></a>TV-3 | `B123456789Z` | `Structure` | `B123456789Z` |
| <a id="tv-4"></a>TV-4 | `A1234567890` | `Structure` | `A1234567890` |
| <a id="tv-5"></a>TV-5 | `P051234567Q` | `Ok` | `P051234567Q` |
| <a id="tv-6"></a>TV-6 | `§123456789Z` | `Characters` | `§123456789Z` |

## Compact examples

| ID | Input | `compact(input)` |
|---|---|---|
| <a id="cv-1"></a>CV-1 | `A123456789Z` | `A123456789Z` |
