import test from 'node:test';
import assert from 'node:assert/strict';
import { decodeChr } from '../../src/index.mjs';

global.__DEV__ = true;

test('decodeChr decodes 32 bytes into 64 pixel values', () => {
    assert.deepEqual(decodeChr('A'.repeat(43)), Array(64).fill(0));
});

test('decodeChr decodes packed values for each supported bit depth', () => {
    const cases = [
        [2, Array(16).fill(0x1b), (i) => i % 4],
        [3, Array(8).fill([0x05, 0x39, 0x77]).flat(), (i) => i % 8],
        [
            4,
            Array.from({ length: 32 }, (_, i) => (((i % 8) * 2) << 4) | ((i % 8) * 2 + 1)),
            (i) => i % 16,
        ],
    ];

    for (const [bitsPerPixel, byteValues, expectedValue] of cases) {
        const base64 = Uint8Array.from(byteValues).toBase64({ omitPadding: true });
        const expected = Array.from({ length: 64 }, (_, i) => expectedValue(i));

        assert.deepEqual(decodeChr(base64, bitsPerPixel), expected);
    }
});

test('decodeChr rejects invalid Base64 characters', () => {
    assert.throws(() => decodeChr('!'.repeat(43)), /Invalid Base64 character data/);
    assert.throws(() => decodeChr(null), /Invalid Base64 character data/);
});

test('decodeChr rejects data that is not exactly 32 bytes', () => {
    assert.throws(() => decodeChr('A'.repeat(42)), /Expected 32 bytes of character data/);
});

test('decodeChr rejects unsupported bit depths', () => {
    assert.throws(() => decodeChr('A'.repeat(43), 1), /bitsPerPixel to be 2, 3, or 4/);
});
