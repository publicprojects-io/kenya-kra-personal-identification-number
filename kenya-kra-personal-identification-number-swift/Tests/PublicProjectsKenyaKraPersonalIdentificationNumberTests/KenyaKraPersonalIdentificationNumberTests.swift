import Foundation
import XCTest
import PublicProjectsKenyaKraPersonalIdentificationNumber

final class KenyaKraPersonalIdentificationNumberTests: XCTestCase {
    /// Every worked example in spec/index.md, with its documented result (nil when valid).
    let worked: [(String, ErrorKind?)] = [
        ("A123456789Z", nil),
        ("A12345678Z", .length),
        ("B123456789Z", .structure),
        ("A1234567890", .structure),
        ("P051234567Q", nil),
        ("§123456789Z", .characters),
    ]

    /// Asserts the result of `validate` for one value; nil means valid.
    func expect(_ value: String, _ want: ErrorKind?, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertEqual(KenyaKraPersonalIdentificationNumber.validate(value), want, "validate(\(value.debugDescription))", file: file, line: line)
    }

    /// Asserts that two strings have the same UTF-8 bytes (String == would allow canonical
    /// equivalents).
    func sameBytes(_ a: String, _ b: String, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertEqual(Array(a.utf8), Array(b.utf8), "\(a.debugDescription) != \(b.debugDescription)", file: file, line: line)
    }

    func testExampleIsValidAndEveryConstructorAgrees() throws {
        expect("A123456789Z", nil)
        XCTAssertTrue(KenyaKraPersonalIdentificationNumber.isValid("A123456789Z"))
        let id = try KenyaKraPersonalIdentificationNumber.parse("A123456789Z")
        sameBytes(id.value, KenyaKraPersonalIdentificationNumber.compact("A123456789Z"))
        sameBytes(id.value, "A123456789Z")
        sameBytes(id.description, id.value)
        XCTAssertEqual(KenyaKraPersonalIdentificationNumber("A123456789Z"), id)
        XCTAssertEqual(KenyaKraPersonalIdentificationNumber(id.description), id)
        XCTAssertEqual(try KenyaKraPersonalIdentificationNumber.parse(KenyaKraPersonalIdentificationNumber.compact("A123456789Z")), id, "two spellings of one identifier differ")
        XCTAssertEqual(Set([id, try KenyaKraPersonalIdentificationNumber.parse(KenyaKraPersonalIdentificationNumber.compact("A123456789Z"))]).count, 1)
        XCTAssertFalse(id < id)
        let data = try JSONEncoder().encode([id])
        let encoder = JSONEncoder()
        encoder.outputFormatting = .withoutEscapingSlashes
        XCTAssertEqual(String(decoding: try encoder.encode([id]), as: UTF8.self), "[\"A123456789Z\"]")
        XCTAssertEqual(try JSONDecoder().decode([KenyaKraPersonalIdentificationNumber].self, from: data), [id])
        XCTAssertThrowsError(try JSONDecoder().decode([KenyaKraPersonalIdentificationNumber].self, from: Data("[\"§123456789Z\"]".utf8)))
    }

    func testWorkedExamples() {
        for (value, want) in worked {
            expect(value, want)
            XCTAssertEqual(KenyaKraPersonalIdentificationNumber.isValid(value), want == nil, "isValid(\(value.debugDescription)) disagrees with validate")
            XCTAssertEqual(KenyaKraPersonalIdentificationNumber(value) == nil, want != nil)
            do {
                let id = try KenyaKraPersonalIdentificationNumber.parse(value)
                XCTAssertNil(want, "parse(\(value.debugDescription)) accepted")
                sameBytes(id.value, KenyaKraPersonalIdentificationNumber.compact(value))
            } catch {
                XCTAssertEqual(error as? ErrorKind, want, "parse(\(value.debugDescription)) threw \(error)")
            }
        }
    }

    func testCompactIsIdempotent() {
        for (value, want) in worked {
            let once = KenyaKraPersonalIdentificationNumber.compact(value)
            sameBytes(KenyaKraPersonalIdentificationNumber.compact(once), once)
            expect(once, want)
        }
    }

    func testValidationIsTotal() {
        let scalars = Array("A123456789Z".unicodeScalars)
        let replacements: [Unicode.Scalar] = ["é", "€", "𝟘", "\u{0}", "a", "Z", "-", " ", "\u{301}"]
        for i in scalars.indices {
            for r in replacements {
                var copied = scalars
                copied[i] = r
                let value = String(String.UnicodeScalarView(copied))
                _ = KenyaKraPersonalIdentificationNumber.validate(value)
                _ = KenyaKraPersonalIdentificationNumber.compact(value)
                _ = KenyaKraPersonalIdentificationNumber(value)
            }
        }
        for i in 0..<max(scalars.count - 1, 0) {
            for r in ["é", "ß", "Ñ", "𝟘", "e\u{301}", "🇬🇧"] {
                let value = String(String.UnicodeScalarView(scalars[..<i])) + r + String(String.UnicodeScalarView(scalars[(i + 2)...]))
                _ = KenyaKraPersonalIdentificationNumber.validate(value)
            }
        }
        for n in 0..<40 {
            for c in ["0", "9", "A", "é", "€", "§"] {
                _ = KenyaKraPersonalIdentificationNumber.validate(String(repeating: c, count: n))
            }
        }
        // Swift strings are always valid Unicode; decoding invalid UTF-8 gives U+FFFD.
        _ = KenyaKraPersonalIdentificationNumber.validate(String(decoding: [0xFF, 0xFE], as: UTF8.self))
    }

    func testErrorsNameTheRuleAndNeverEchoTheInput() {
        let error = KenyaKraPersonalIdentificationNumber.validate("§123456789Z")
        XCTAssertEqual(error, .characters)
        XCTAssertEqual(error?.description, "characters that cannot appear in this identifier")
        XCTAssertFalse(String(describing: error).contains("§"))
        XCTAssertEqual(ErrorKind.checksum.description, "the check digit or check letter does not match")
        XCTAssertEqual(ErrorKind.allCases.map(\.rawValue), ["Characters", "Length", "Checksum", "Date", "Structure"])
    }

    // Scheme-specific cases, ported from the Rust crate's tests.

    func testCoversWorkedCases() {
        expect("A12345678Z", .length)
        expect("B123456789Z", .structure)
        expect("A1234567890", .structure)
        expect("P051234567Q", nil)
    }
}
