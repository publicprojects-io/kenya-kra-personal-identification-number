import { describe, expect, test } from "vitest";

import { compact, ERROR_MESSAGES, IdentifierError, isValid, validate, KenyaKraPersonalIdentificationNumber, type ValidationResult } from "../src/index.js";

/** Every worked example in spec/index.md, with its documented result. */
const WORKED: ReadonlyArray<readonly [string, ValidationResult]> = [
    ["A123456789Z", { valid: true }],
    ["A12345678Z", { valid: false, error: "Length" }],
    ["B123456789Z", { valid: false, error: "Structure" }],
    ["A1234567890", { valid: false, error: "Structure" }],
    ["P051234567Q", { valid: true }],
    ["§123456789Z", { valid: false, error: "Characters" }],
];

describe("@publicprojects/kenya-kra-personal-identification-number-with-typescript", () => {
    test("the documented example is valid, and every constructor agrees with validate", () => {
        expect(validate("A123456789Z")).toEqual({ valid: true });
        expect(isValid("A123456789Z")).toBe(true);
        const id = KenyaKraPersonalIdentificationNumber.parse("A123456789Z");
        expect(id.value).toBe(compact("A123456789Z"));
        expect(id.value).toBe("A123456789Z");
        expect(String(id)).toBe(id.value);
        expect(JSON.parse(JSON.stringify(id))).toBe(id.value);
        expect(KenyaKraPersonalIdentificationNumber.tryParse("A123456789Z")?.equals(id)).toBe(true);
        expect(id.equals(id)).toBe(true);
        expect(id.equals(KenyaKraPersonalIdentificationNumber.parse(compact("A123456789Z")))).toBe(true);
        expect(id.equals(null)).toBe(false);
        expect(id.equals(undefined)).toBe(false);
        expect(id.equals(id.value)).toBe(false);
        expect(id.equals({})).toBe(false);
    });

    test.each(WORKED)("worked example %j", (value, expected) => {
        expect(validate(value)).toEqual(expected);
        expect(isValid(value)).toBe(expected.valid);
        if (expected.valid) {
            expect(KenyaKraPersonalIdentificationNumber.parse(value).value).toBe(compact(value));
        } else {
            expect(() => KenyaKraPersonalIdentificationNumber.parse(value)).toThrow(IdentifierError);
            try {
                KenyaKraPersonalIdentificationNumber.parse(value);
            } catch (error) {
                expect((error as IdentifierError).kind).toBe(expected.error);
            }
            expect(KenyaKraPersonalIdentificationNumber.tryParse(value)).toBeUndefined();
        }
    });

    test("compact is idempotent, and validating a value or its compact form agrees", () => {
        for (const [value] of WORKED) {
            const once = compact(value);
            expect(compact(once)).toBe(once);
            expect(validate(once)).toEqual(validate(value));
        }
    });

    test("validation is total: no string throws", () => {
        const example = [..."A123456789Z"];
        for (let i = 0; i < example.length; i++) {
            for (const replacement of ["é", "€", "𝟘", "\u0000", "a", "Z", "-", " "]) {
                const chars = [...example];
                chars[i] = replacement;
                expect(() => validate(chars.join(""))).not.toThrow();
                expect(() => compact(chars.join(""))).not.toThrow();
            }
        }
        for (let i = 0; i + 1 < example.length; i++) {
            for (const replacement of ["é", "ß", "Ñ"]) {
                const chars = [...example];
                chars.splice(i, 2, replacement);
                expect(() => validate(chars.join(""))).not.toThrow();
            }
        }
        for (let n = 0; n < 40; n++) {
            for (const c of ["0", "9", "A", "é", "€", "§"]) {
                expect(() => validate(c.repeat(n))).not.toThrow();
            }
        }
        expect(() => validate("\ud800" + "A123456789Z")).not.toThrow();
    });

    test("errors name the rule and never echo the input", () => {
        const result = validate("§123456789Z");
        expect(result).toEqual({ valid: false, error: "Characters" });
        expect(() => KenyaKraPersonalIdentificationNumber.parse("§123456789Z")).toThrow(IdentifierError);
        try {
            KenyaKraPersonalIdentificationNumber.parse("§123456789Z");
        } catch (error) {
            expect(error).toBeInstanceOf(IdentifierError);
            expect((error as IdentifierError).kind).toBe("Characters");
            expect((error as IdentifierError).message).toBe(ERROR_MESSAGES.Characters);
            expect((error as IdentifierError).message).not.toContain("§");
        }
        expect(KenyaKraPersonalIdentificationNumber.tryParse("§123456789Z")).toBeUndefined();
        expect(ERROR_MESSAGES.Checksum).toBe("the check digit or check letter does not match");
        expect(Object.isFrozen(ERROR_MESSAGES)).toBe(true);
    });

    test("a value that is not a string is a programming error", () => {
        expect(() => validate(42 as unknown as string)).toThrow(/^validate:/);
        expect(() => isValid(42 as unknown as string)).toThrow(/^isValid:/);
        expect(() => compact(null as unknown as string)).toThrow(/^compact:/);
        expect(() => KenyaKraPersonalIdentificationNumber.parse(undefined as unknown as string)).toThrow(/^KenyaKraPersonalIdentificationNumber\.parse:/);
        expect(() => KenyaKraPersonalIdentificationNumber.tryParse(undefined as unknown as string)).toThrow(/^KenyaKraPersonalIdentificationNumber\.tryParse:/);
    });
});

describe("@publicprojects/kenya-kra-personal-identification-number-with-typescript: scheme-specific cases", () => {
    test("covers worked cases", () => {
        expect(validate("A12345678Z")).toEqual({ valid: false, error: "Length" });
        expect(validate("B123456789Z")).toEqual({ valid: false, error: "Structure" });
        expect(validate("A1234567890")).toEqual({ valid: false, error: "Structure" });
        expect(validate("P051234567Q")).toEqual({ valid: true });
    });
});
