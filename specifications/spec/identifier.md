---
title: "Identifier: KRA Personal Identification Number (PIN) (Kenya)"
identifier: kenya-kra-personal-identification-number
version: 0.1.1
status: accepted
---

# Identifier: KRA Personal Identification Number (PIN) (Kenya)

| | |
|---|---|
| Country | Kenya |
| Country (native) | Kenya |
| ISO 3166 code | `KE` |
| Identifier | KRA Personal Identification Number (PIN) |
| Native name | KRA Personal Identification Number (PIN) |
| Check digit | none published; format rules only |
| Error kinds reported | `Characters`, `Length`, `Structure` |

## Description

Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or other entity), nine digits and a final letter whose algorithm is not published. Not the same as the national ID number or Maisha Namba.

## Where it is found

Printed on the KRA PIN certificate from the iTax portal, and on eTIMS invoices, payslips and tax returns.

## Validation is not verification

A value that passes `validate` is well formed. Only the issuing authority can say whether it was
issued, whether it is current, and to whom it belongs.

## References

- [Kenya Revenue Authority](https://en.wikipedia.org/wiki/Kenya_Revenue_Authority)
- Lily Design System `kenya-kra-personal-identification-number-input` and `kenya-kra-personal-identification-number-view` components, whose documented format
  and validator the family follows.
- The reference implementation, the Rust crate [`kenya-kra-personal-identification-number`](https://github.com/publicprojects-io/kenya-kra-personal-identification-number/tree/main/implementations/rust).
