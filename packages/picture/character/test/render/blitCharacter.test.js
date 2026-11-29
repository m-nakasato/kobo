import test from 'node:test';
import assert from 'node:assert/strict';
import { blitCharacter } from '../../src/index.mjs';

global.__DEV__ = true;

const createPixels = () => Array(64).fill(0);

test('blitCharacter writes opaque RGB values and preserves transparent pixels', () => {
    const target = new Uint8ClampedArray(8 * 8 * 4);
    target.fill(12);
    const pixels = createPixels();
    pixels[0] = 1;
    const palette = [null, [100, 150, 200]];

    blitCharacter(target, 8, pixels, palette, 0, 0);

    assert.deepEqual(Array.from(target.slice(0, 4)), [100, 150, 200, 255]);
    assert.deepEqual(Array.from(target.slice(4, 8)), [12, 12, 12, 12]);
});

test('blitCharacter lets later characters overwrite earlier colors', () => {
    const target = new Uint8ClampedArray(8 * 8 * 4);
    const redPixels = createPixels();
    const bluePixels = createPixels();
    redPixels[1] = 1;
    bluePixels[0] = 1;

    blitCharacter(target, 8, redPixels, [null, [255, 0, 0]], 0, 0);
    blitCharacter(target, 8, bluePixels, [null, [0, 0, 255]], 1, 0);

    assert.deepEqual(Array.from(target.slice(4, 8)), [0, 0, 255, 255]);
});

test('blitCharacter clips pixels outside the target buffer', () => {
    const target = new Uint8ClampedArray(4 * 4 * 4);
    const pixels = createPixels();
    pixels[63] = 1;

    blitCharacter(target, 4, pixels, [null, [20, 40, 60]], -4, -4);

    assert.deepEqual(Array.from(target.slice(-4)), [20, 40, 60, 255]);
});

test('blitCharacter rejects malformed pixels and missing palette entries', () => {
    const target = new Uint8ClampedArray(8 * 8 * 4);
    const pixels = createPixels();

    assert.throws(
        () => blitCharacter(target, 7, pixels, [null], 0, 0),
        /targetWidth must match the RGBA target buffer/,
    );
    assert.throws(
        () => blitCharacter(target, 8, Array(63).fill(0), [null], 0, 0),
        /pixels must contain 64 integer indices/,
    );

    pixels[0] = 16;
    assert.throws(
        () => blitCharacter(target, 8, pixels, [null], 0, 0),
        /pixels must contain 64 integer indices/,
    );

    pixels[0] = 1;
    assert.throws(
        () => blitCharacter(target, 8, pixels, [null], 0, 0),
        /palette entry 1 must be an RGB triplet/,
    );
    assert.throws(
        () => blitCharacter(target, 8, pixels, [null, [0, 0, 0]], 0.5, 0),
        /x and y must be integer pixel coordinates/,
    );
});
