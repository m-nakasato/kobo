import test from 'node:test';
import assert from 'node:assert/strict';
import { decodePlt } from '../../src/index.mjs';

global.__DEV__ = true;

test('decodePlt parses encoded HSV triplets', () => {
    assert.deepEqual(decodePlt('33300F'), [
        [3, 3, 3],
        [0, 0, 15],
    ]);
});

test('decodePlt rejects invalid palette data', () => {
    for (const encoded of ['', '00', '0000', 'GGG', '000'.repeat(16)]) {
        assert.throws(() => decodePlt(encoded), {
            name: 'RangeError',
            message: 'palette must contain 1 to 15 hexadecimal HSV triplets',
        });
    }

    assert.throws(() => decodePlt(null), {
        name: 'TypeError',
        message: 'palette must be a hexadecimal HSV string',
    });
});
