import test from 'node:test';
import assert from 'node:assert/strict';
import { readPlt, writePlt } from '../../src/index.mjs';

global.__DEV__ = true;

test('writePlt encodes HSV triplets as uppercase hexadecimal', () => {
    const palette = [
        [3, 3, 3],
        [0, 0, 15],
    ];

    assert.equal(writePlt(palette), '33300F');
    assert.deepEqual(readPlt(writePlt(palette)), palette);
});

test('writePlt rejects invalid palettes', () => {
    assert.throws(() => writePlt(null), {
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
        assert.throws(() => writePlt(palette), {
            name: 'RangeError',
        });
    }
});
