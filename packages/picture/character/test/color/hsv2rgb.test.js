import test from 'node:test';
import assert from 'node:assert/strict';
import { hsv2rgb } from '../../src/index.mjs';

global.__DEV__ = true;

test('hsv2rgb defaults to 16-level input', () => {
    assert.deepEqual(hsv2rgb(0, 0, 15), [255, 255, 255]);
});

test('hsv2rgb supports color depths from 4 through 16', () => {
    assert.deepEqual(hsv2rgb(0, 0, 3, 4), [255, 255, 255]);
    assert.deepEqual(hsv2rgb(3, 3, 3, 4), [158, 0, 255]);
    assert.deepEqual(hsv2rgb(3, 3, 3, 16), [49, 51, 41]);
});

test('hsv2rgb rejects invalid color depths', () => {
    for (const colorDepth of [3, 17, 4.5, '16', NaN]) {
        assert.throws(() => hsv2rgb(0, 0, 0, colorDepth), {
            name: 'RangeError',
            message: 'colorDepth must be an integer between 4 and 16',
        });
    }
});

test('hsv2rgb rejects invalid HSV components', () => {
    for (const [h, s, v] of [
        [-1, 0, 0],
        [16, 0, 0],
        [0, -1, 0],
        [0, 16, 0],
        [0, 0, -1],
        [0, 0, 16],
        [0.5, 0, 0],
        [0, '1', 0],
    ]) {
        assert.throws(() => hsv2rgb(h, s, v), RangeError);
    }
});
