<?php

declare(strict_types=1);

namespace PublicProjects\KenyaKraPersonalIdentificationNumber\Tests;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use PublicProjects\KenyaKraPersonalIdentificationNumber\ErrorKind;
use PublicProjects\KenyaKraPersonalIdentificationNumber\IdentifierException;
use PublicProjects\KenyaKraPersonalIdentificationNumber\KenyaKraPersonalIdentificationNumber;

final class KenyaKraPersonalIdentificationNumberTest extends TestCase
{
    /**
     * Every worked example in spec/index.md, with its documented result (null when valid).
     *
     * @return list<array{string, ?ErrorKind}>
     */
    public static function worked(): array
    {
        return [
            ['A123456789Z', null],
            ['A12345678Z', ErrorKind::Length],
            ['B123456789Z', ErrorKind::Structure],
            ['A1234567890', ErrorKind::Structure],
            ['P051234567Q', null],
            ['§123456789Z', ErrorKind::Characters],
        ];
    }

    /**
     * Asserts the result of validate for one value; a null expected kind means valid.
     */
    private function expect(string $value, ?ErrorKind $expected): void
    {
        self::assertSame($expected, KenyaKraPersonalIdentificationNumber::validate($value), $value);
    }

    public function testExampleIsValidAndEveryConstructorAgrees(): void
    {
        $this->expect('A123456789Z', null);
        self::assertTrue(KenyaKraPersonalIdentificationNumber::isValid('A123456789Z'));
        $id = KenyaKraPersonalIdentificationNumber::parse('A123456789Z');
        self::assertSame(KenyaKraPersonalIdentificationNumber::compact('A123456789Z'), $id->value());
        self::assertSame('A123456789Z', $id->value());
        self::assertSame($id->value(), (string) $id);
        $again = KenyaKraPersonalIdentificationNumber::tryParse('A123456789Z');
        self::assertNotNull($again);
        self::assertTrue($id->equals($again));
        self::assertTrue($id->equals(KenyaKraPersonalIdentificationNumber::parse(KenyaKraPersonalIdentificationNumber::compact('A123456789Z'))));
        self::assertFalse($id->equals($id->value()));
        self::assertSame('"A123456789Z"', json_encode($id, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }

    #[DataProvider('worked')]
    public function testWorkedExamples(string $value, ?ErrorKind $expected): void
    {
        $this->expect($value, $expected);
        self::assertSame($expected === null, KenyaKraPersonalIdentificationNumber::isValid($value));
        if ($expected === null) {
            self::assertSame(KenyaKraPersonalIdentificationNumber::compact($value), KenyaKraPersonalIdentificationNumber::parse($value)->value());
        } else {
            try {
                KenyaKraPersonalIdentificationNumber::parse($value);
                self::fail('parse accepted an invalid value');
            } catch (IdentifierException $e) {
                self::assertSame($expected, $e->kind());
            }
            self::assertNull(KenyaKraPersonalIdentificationNumber::tryParse($value));
        }
    }

    #[DataProvider('worked')]
    public function testCompactIsIdempotent(string $value, ?ErrorKind $expected): void
    {
        $once = KenyaKraPersonalIdentificationNumber::compact($value);
        self::assertSame($once, KenyaKraPersonalIdentificationNumber::compact($once));
        $this->expect($once, $expected);
    }

    public function testValidationIsTotal(): void
    {
        $chars = preg_split('//u', 'A123456789Z', -1, PREG_SPLIT_NO_EMPTY);
        self::assertIsArray($chars);
        $n = count($chars);
        $values = [];
        for ($i = 0; $i < $n; $i++) {
            foreach (['é', '€', '𝟘', "\0", 'a', 'Z', '-', ' '] as $replacement) {
                $copy = $chars;
                $copy[$i] = $replacement;
                $values[] = implode('', $copy);
            }
        }
        for ($i = 0; $i + 1 < $n; $i++) {
            foreach (['é', 'ß', 'Ñ', '𝟘'] as $replacement) {
                $values[] = implode('', array_slice($chars, 0, $i)) . $replacement . implode('', array_slice($chars, $i + 2));
            }
        }
        for ($k = 0; $k < 40; $k++) {
            foreach (['0', '9', 'A', 'é', '€', '§'] as $c) {
                $values[] = str_repeat($c, $k);
            }
        }
        // Invalid UTF-8 is a PHP string too.
        $values[] = "\xff\xfe";
        foreach ($values as $value) {
            $result = KenyaKraPersonalIdentificationNumber::validate($value);
            self::assertSame($result === null, KenyaKraPersonalIdentificationNumber::isValid($value));
            $once = KenyaKraPersonalIdentificationNumber::compact($value);
            self::assertSame($once, KenyaKraPersonalIdentificationNumber::compact($once));
            self::assertSame($result, KenyaKraPersonalIdentificationNumber::validate($once));
        }
    }

    public function testErrorsNameTheRuleAndNeverEchoTheInput(): void
    {
        $this->expect('§123456789Z', ErrorKind::Characters);
        try {
            KenyaKraPersonalIdentificationNumber::parse('§123456789Z');
            self::fail('parse accepted an invalid value');
        } catch (IdentifierException $e) {
            self::assertSame(ErrorKind::Characters, $e->kind());
            self::assertSame(ErrorKind::Characters->description(), $e->getMessage());
            self::assertStringNotContainsString('§', $e->getMessage());
        }
        self::assertSame('the check digit or check letter does not match', ErrorKind::Checksum->description());
        self::assertSame(
            [ErrorKind::Characters, ErrorKind::Length, ErrorKind::Checksum, ErrorKind::Date, ErrorKind::Structure],
            ErrorKind::cases(),
        );
        foreach (ErrorKind::cases() as $kind) {
            self::assertSame($kind->name, $kind->value);
        }
    }

    // Scheme-specific cases, ported from the Rust crate's tests.

    public function testCoversWorkedCases(): void
    {
        $this->expect('A12345678Z', ErrorKind::Length);
        $this->expect('B123456789Z', ErrorKind::Structure);
        $this->expect('A1234567890', ErrorKind::Structure);
        $this->expect('P051234567Q', null);
    }
}
