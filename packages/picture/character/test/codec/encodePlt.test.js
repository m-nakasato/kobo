import test from 'node:test';
import assert from 'node:assert/strict';
import { decodePlt, encodePlt } from '../../src/index.mjs';

global.__DEV__ = true;

test('encodePlt encodes HSV triplets as uppercase hexadecimal', () => {
    const palette = [
        [3, 3, 3],
        [0, 0, 15],
    ];

    assert.equal(encodePlt(palette), '33300F');
    assert.deepEqual(decodePlt(encodePlt(palette)), palette);
});

test('encodePlt rejects invalid palettes', () => {
    assert.throws(() => encodePlt(null), {
        name: 'TypeError',
        message: 'palette must be an array of HSV triplets',
    });

    for (const palette of [
        [],
        Array(16).fill([0, 0, 0]),
        new Array(1),
        [[0, 0]],
        [[0, 0, 16]],
        [[0, 0, 1.5]],
        [new Array(3)],
    ]) {
        assert.throws(() => encodePlt(palette), {
            name: 'RangeError',
        });
    }
});
