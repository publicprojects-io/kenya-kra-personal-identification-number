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
 * ```ts
 * import { validate, KenyaKraPersonalIdentificationNumber } from "@publicprojects/kenya-kra-personal-identification-number-with-typescript";
 *
 * validate("A123456789Z"); // { valid: true }
 * KenyaKraPersonalIdentificationNumber.parse("A123456789Z").value; // "A123456789Z"
 * ```
 *
 * This package is the TypeScript twin of the Rust crate `kenya-kra-personal-identification-number`:
 * same rules, same error
 * kinds, same worked examples. The contract is in `spec/index.md`.
 *
 * @packageDocumentation
 */

/**
 * The rule an identifier broke. The kinds are the same in every identifier package of this
 * family, and match the Rust crates' `Error` variants.
 *
 * - `"Characters"`: reported for a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: reported for too few or too many characters once separators are removed.
 * - `"Checksum"`: never reported by this identifier.
 * - `"Date"`: never reported by this identifier.
 * - `"Structure"`: reported for a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.
 */
export type ErrorKind = "Characters" | "Length" | "Checksum" | "Date" | "Structure";

/**
 * A short lower-case description of each {@link ErrorKind}, the same text as the Rust crate's
 * `Display`. Suitable for a log line or as the basis of a user-facing message; it never contains
 * any part of the input.
 *
 * @example
 * ```ts
 * ERROR_MESSAGES.Checksum; // "the check digit or check letter does not match"
 * ```
 */
export const ERROR_MESSAGES: Readonly<Record<ErrorKind, string>> = Object.freeze({
    Characters: "characters that cannot appear in this identifier",
    Length: "the wrong number of characters",
    Checksum: "the check digit or check letter does not match",
    Date: "an embedded date that is not a real calendar date",
    Structure: "a structural rule of the scheme is broken",
});

/**
 * The result of {@link validate}: valid, or invalid with the first rule broken.
 */
export type ValidationResult =
    | { readonly valid: true }
    | { readonly valid: false; readonly error: ErrorKind };

/**
 * Thrown by {@link KenyaKraPersonalIdentificationNumber.parse} for a value that {@link validate} rejects. Its `kind` names
 * the rule broken and its `message` is {@link ERROR_MESSAGES}`[kind]`; neither contains any
 * part of the input, so it is safe to log.
 *
 * @example
 * ```ts
 * try {
 *     KenyaKraPersonalIdentificationNumber.parse("§123456789Z");
 * } catch (error) {
 *     if (error instanceof IdentifierError) error.kind; // "Characters"
 * }
 * ```
 */
export class IdentifierError extends Error {
    /** The rule the value broke. */
    readonly kind: ErrorKind;

    /** @param kind - The rule the value broke. */
    constructor(kind: ErrorKind) {
        super(ERROR_MESSAGES[kind]);
        this.name = "IdentifierError";
        this.kind = kind;
    }
}

/** The one valid result, shared because it carries no data. */
const VALID: ValidationResult = Object.freeze({ valid: true });

/**
 * A value that is not a string is a programming error, not invalid data, so it throws.
 *
 * @throws TypeError when `value` is not a string.
 */
function requireString(value: unknown, name: string): string {
    if (typeof value !== "string") {
        throw new TypeError(`${name}: expected a string, got ${typeof value}`);
    }
    return value;
}

/**
 * Validates a KRA Personal Identification Number (PIN) (Kenya).
 *
 * Eleven characters: A for an individual (P for a company or other entity), nine digits and a final
 * letter, the Kenya Revenue Authority personal identification number (PIN). The final letter's
 * algorithm is not published, so the shape is checked.
 *
 * The value is first reduced to its {@link compact} form; the rules then run in order and the
 * first one broken is returned. The errors this identifier can report, in that order:
 *
 * - `"Characters"`: a character outside the identifier's alphabet, such as a letter where only digits belong, a lower-case letter, or a symbol.
 * - `"Length"`: too few or too many characters once separators are removed.
 * - `"Structure"`: a rule of the scheme is broken, such as an unassigned prefix, a reserved block, a region code that does not exist, or a serial that is never issued.
 *
 * @param value - The identifier as typed or stored, with or without separators.
 * @returns `{ valid: true }`, or `{ valid: false, error }` naming the first rule broken. A
 *   valid value is well formed; it is not proof that the identifier was issued.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * validate("A123456789Z"); // { valid: true }
 * validate("§123456789Z"); // { valid: false, error: "Characters" }
 * ```
 */
export function validate(value: string): ValidationResult {
    // Separators are removed first, then the identifier's own rules run on what remains.
    const error = validateCompact(compactUnchecked(requireString(value, "validate")));
    return error === null ? VALID : Object.freeze({ valid: false, error });
}

/**
 * True when {@link validate} accepts the identifier. Use it where only a yes or no is needed,
 * such as filtering a list; use {@link validate} when the reason matters.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * isValid("A123456789Z"); // true
 * isValid(""); // false
 * ```
 */
export function isValid(value: string): boolean {
    return validateCompact(compactUnchecked(requireString(value, "isValid"))) === null;
}

/**
 * The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched.
 *
 * {@link validate} calls this first, and {@link KenyaKraPersonalIdentificationNumber} stores its result. It never fails on
 * a string: validation, not normalization, decides whether a value is acceptable. Applying it
 * twice gives the same result as applying it once.
 *
 * @param value - The identifier as typed or stored.
 * @throws TypeError when `value` is not a string.
 *
 * @example
 * ```ts
 * compact("A123456789Z"); // "A123456789Z"
 * ```
 */
export function compact(value: string): string {
    return compactUnchecked(requireString(value, "compact"));
}

/**
 * A KRA Personal Identification Number (PIN) (Kenya) that has passed {@link validate}, held in its
 * {@link compact} form.
 *
 * The constructor is private: the only ways to make one are {@link KenyaKraPersonalIdentificationNumber.parse} and
 * {@link KenyaKraPersonalIdentificationNumber.tryParse}, and both validate first, so holding a `KenyaKraPersonalIdentificationNumber` proves the value
 * is well formed. Two spellings of one identifier give equal values.
 *
 * @example
 * ```ts
 * const id = KenyaKraPersonalIdentificationNumber.parse("A123456789Z");
 * id.value; // "A123456789Z"
 * String(id); // "A123456789Z"
 * JSON.stringify({ id }); // "{\"id\":\"A123456789Z\"}"
 * ```
 */
export class KenyaKraPersonalIdentificationNumber {
    readonly #value: string;

    private constructor(value: string) {
        this.#value = value;
    }

    /**
     * Validates the identifier and keeps its {@link compact} form.
     *
     * @param value - The identifier as typed or stored.
     * @returns The validated identifier.
     * @throws {@link IdentifierError} naming the first rule broken; see {@link validate}.
     * @throws TypeError when `value` is not a string.
     *
     * @example
     * ```ts
     * KenyaKraPersonalIdentificationNumber.parse("A123456789Z").value; // "A123456789Z"
     * ```
     */
    static parse(value: string): KenyaKraPersonalIdentificationNumber {
        const normalized = compactUnchecked(requireString(value, "KenyaKraPersonalIdentificationNumber.parse"));
        const error = validateCompact(normalized);
        if (error !== null) throw new IdentifierError(error);
        return new KenyaKraPersonalIdentificationNumber(normalized);
    }

    /**
     * Like {@link KenyaKraPersonalIdentificationNumber.parse}, but returns `undefined` instead of throwing for an invalid
     * value.
     *
     * @param value - The identifier as typed or stored.
     * @throws TypeError when `value` is not a string.
     *
     * @example
     * ```ts
     * KenyaKraPersonalIdentificationNumber.tryParse("§123456789Z"); // undefined
     * ```
     */
    static tryParse(value: string): KenyaKraPersonalIdentificationNumber | undefined {
        const normalized = compactUnchecked(requireString(value, "KenyaKraPersonalIdentificationNumber.tryParse"));
        return validateCompact(normalized) === null ? new KenyaKraPersonalIdentificationNumber(normalized) : undefined;
    }

    /** The identifier in its {@link compact} form. */
    get value(): string {
        return this.#value;
    }

    /** True when both hold the same identifier (compared in {@link compact} form). */
    equals(other: unknown): boolean {
        return other instanceof KenyaKraPersonalIdentificationNumber && this.#value === other.#value;
    }

    /** The {@link compact} form, without separators. */
    toString(): string {
        return this.#value;
    }

    /** The {@link compact} form, so `JSON.stringify` writes the identifier as a string. */
    toJSON(): string {
        return this.#value;
    }
}

// ---------------------------------------------------------------------------------------------
// The validator. It receives the compact form and applies the scheme's rules in order,
// returning the first rule broken, or null when every rule passes. It returns exactly what the
// Rust crate's validator returns for the same input.

function validateCompact(s: string): ErrorKind | null {
    // Only digits and upper-case letters may appear.
    if (!isUpperAlnum(s)) return "Characters";
    // A KRA PIN is exactly eleven characters.
    if (s.length !== 11) return "Length";
    // Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
    // letter; anything else is Structure.
    return (s[0] === "A" || s[0] === "P") && isDigits(s.slice(1, 10)) && isUpper(s.slice(10))
        ? null
        : "Structure";
}

/** Separators removed; see the exported `compact`. */
function compactUnchecked(value: string): string {
    return stripSeparators(value);
}

// ---------------------------------------------------------------------------------------------
// Private helpers. Each identifier package carries its own copy of the helpers it uses, so the
// packages share no code and have no runtime dependencies.

/** The identifier with its separators (space, dot, dash, slash) removed; nothing else is touched. */
function stripSeparators(value: string): string {
    return value.replace(/[ .\-/]/g, "");
}

/** True when `s` is non-empty and every character is an ASCII digit. */
function isDigits(s: string): boolean {
    return /^[0-9]+$/.test(s);
}

/** True when `s` is non-empty and every character is an ASCII upper-case letter. */
function isUpper(s: string): boolean {
    return /^[A-Z]+$/.test(s);
}

/** True when `s` is non-empty and every character is an ASCII digit or upper-case letter. */
function isUpperAlnum(s: string): boolean {
    return /^[0-9A-Z]+$/.test(s);
}
