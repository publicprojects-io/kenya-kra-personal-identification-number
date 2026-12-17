/**
 * # KRA Personal Identification Number (PIN) — Kenya
 *
 * Validate the KRA Personal Identification Number (PIN) of Kenya (KRA Personal Identification
 * Number (PIN)).
 *
 * Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or
 * other entity), nine digits and a final letter whose algorithm is not published. Not the same as
 * the national ID number or Maisha Namba.
 *
 * **Where to find it:** Printed on the KRA PIN certificate from the iTax portal, and on eTIMS
 * invoices, payslips and tax returns.
 *
 * | | |
 * |---|---|
 * | Country | Kenya (Kenya), ISO 3166 code `KE` |
 * | Identifier | KRA Personal Identification Number (PIN) |
 * | Native name | KRA Personal Identification Number (PIN) |
 * | Check digit | none published; format rules only |
 *
 * ## Format
 *
 * Eleven characters issued by the Kenya Revenue Authority: A for an individual (P for a company or
 * other entity), nine digits and a final letter whose algorithm is not published. Not the same as
 * the national ID number or Maisha Namba.
 *
 * ## Validation rules
 *
 * Eleven characters: A for an individual (P for a company or other entity), nine digits and a final
 * letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's
 * algorithm is not published, so the shape is checked.
 *
 * The rules are tried in order and the first one broken is reported:
 *
 * - `"Characters"`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: too few or too many characters once separators are removed.
 * - `"Structure"`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.
 *
 * Nothing is repaired: a value is never trimmed to length, padded, re-cased or guessed. A value
 * that passes is well formed; it does not prove that the identifier was issued.
 *
 * ## Example
 *
 * ```js
 * import { validate, KenyaKraPersonalIdentificationNumber } from "@publicprojects/kenya-kra-personal-identification-number-with-javascript";
 *
 * validate("A123456789Z"); // { valid: true }
 * KenyaKraPersonalIdentificationNumber.parse("A123456789Z").value; // "A123456789Z"
 * ```
 *
 * This package is the JavaScript twin of the Rust crate `kenya-kra-personal-identification-number`:
 * same rules, same error
 * kinds, same worked examples. The contract is in `spec/index.md`.
 *
 * @packageDocumentation
 */

/**
 * The rule an identifier broke. The kinds are the same in every identifier package of this
 * family, and match the Rust crates' `Error` variants.
 */
export type ErrorKind = "Characters" | "Length" | "Checksum" | "Date" | "Structure";

/** The result of {@link validate}: valid, or invalid with the first rule broken. */
export type ValidationResult =
    | { readonly valid: true }
    | { readonly valid: false; readonly error: ErrorKind };

/**
 * A short lower-case description of each {@link ErrorKind}, the same text as the Rust crate's
 * `Display`. It never contains any part of the input.
 */
export declare const ERROR_MESSAGES: {
    readonly Characters: "characters that cannot appear in this identifier";
    readonly Length: "the wrong number of characters";
    readonly Checksum: "the check digit or check letter does not match";
    readonly Date: "an embedded date that is not a real calendar date";
    readonly Structure: "a structural rule of the scheme is broken";
};

/**
 * Thrown by {@link KenyaKraPersonalIdentificationNumber.parse} for a value that {@link validate} rejects. Its `kind` names
 * the rule broken and its `message` is {@link ERROR_MESSAGES}`[kind]`; neither contains any
 * part of the input, so it is safe to log.
 */
export declare class IdentifierError extends Error {
    /** The rule the value broke. */
    readonly kind: ErrorKind;
    /** @param kind - The rule the value broke. */
    constructor(kind: ErrorKind);
}

/**
 * Validates a KRA Personal Identification Number (PIN) (Kenya): `{ valid: true }`, or
 * `{ valid: false, error }` naming the first rule broken.
 *
 * @param value - The identifier as typed or stored, with or without separators.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * validate("A123456789Z"); // { valid: true }
 * validate("§123456789Z"); // { valid: false, error: "Characters" }
 * ```
 */
export declare function validate(value: string): ValidationResult;

/**
 * True when {@link validate} accepts the identifier.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 */
export declare function isValid(value: string): boolean;

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * compact("A123456789Z"); // "A123456789Z"
 * ```
 */
export declare function compact(value: string): string;

/**
 * A KRA Personal Identification Number (PIN) (Kenya) that has passed {@link validate}, held in its
 * {@link compact} form. Make one with {@link KenyaKraPersonalIdentificationNumber.parse} or {@link KenyaKraPersonalIdentificationNumber.tryParse}.
 */
export declare class KenyaKraPersonalIdentificationNumber {
    #private;
    private constructor();
    /**
     * Validates the identifier and keeps its {@link compact} form.
     *
     * @throws {@link IdentifierError} naming the first rule broken.
     * @throws TypeError when `value` is not a string.
     */
    static parse(value: string): KenyaKraPersonalIdentificationNumber;
    /**
     * Like {@link KenyaKraPersonalIdentificationNumber.parse}, but returns `undefined` instead of throwing for an
     * invalid value.
     *
     * @throws TypeError when `value` is not a string.
     */
    static tryParse(value: string): KenyaKraPersonalIdentificationNumber | undefined;
    /** The identifier in its {@link compact} form. */
    get value(): string;
    /** True when both hold the same identifier (compared in {@link compact} form). */
    equals(other: unknown): boolean;
    /** The {@link compact} form, without separators. */
    toString(): string;
    /** The {@link compact} form, so `JSON.stringify` writes the identifier as a string. */
    toJSON(): string;
}
