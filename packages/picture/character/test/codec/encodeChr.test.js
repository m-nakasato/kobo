import test from 'node:test';
import assert from 'node:assert/strict';
import { decodeChr, encodeChr } from '../../src/index.mjs';

global.__DEV__ = true;

test('encodeChr encodes 64 pixel values without Base64 padding', () => {
    const pixels = Array.from({ length: 64 }, (_, i) => (i % 16).toString(16).toUpperCase());
    const character = encodeChr(pixels);

    assert.equal(character.length, 43);
    assert.deepEqual(
        decodeChr(character),
        pixels.map((pixel) => Number.parseInt(pixel, 16)),
    );
});

test('encodeChr packs values for each supported bit depth', () => {
    const cases = [
        [2, Array(16).fill(0x1b), 4],
        [3, Array(8).fill([0x05, 0x39, 0x77]).flat(), 8],
        [4, Array.from({ length: 32 }, (_, i) => (((i % 8) * 2) << 4) | ((i % 8) * 2 + 1)), 16],
    ];

    for (const [bitsPerPixel, expectedBytes, valueCount] of cases) {
        const pixels = Array.from({ length: 64 }, (_, i) =>
            (i % valueCount).toString(16).toUpperCase(),
        );
        const expected = Uint8Array.from(expectedBytes).toBase64({ omitPadding: true });

        assert.equal(encodeChr(pixels, bitsPerPixel), expected);
        assert.deepEqual(
            decodeChr(expected, bitsPerPixel),
            pixels.map((pixel) => Number.parseInt(pixel, 16)),
        );
    }
});

test('encodeChr rejects an invalid pixel count or value', () => {
    assert.throws(() => encodeChr(Array(63).fill('0')), /Expected 64 hexadecimal pixel values/);
    assert.throws(
        () => encodeChr([...Array(63).fill('0'), 'G']),
        /Expected 64 hexadecimal pixel values/,
    );
});

test('encodeChr rejects values that exceed the selected bit depth', () => {
    assert.throws(() => encodeChr([...Array(63).fill('0'), '4'], 2), /from 0 to 3/);
    assert.throws(() => encodeChr(Array(64).fill('0'), 1), /bitsPerPixel to be 2, 3, or 4/);
});
