import test from 'node:test';
import assert from 'node:assert/strict';
import { lfsr } from '../../src/utils/lfsr.mjs';

global.__DEV__ = true;

test('lfsr validates tap positions and generates bounded bits', () => {
    assert.throws(() => lfsr(2), RangeError);
    for (const tapPosition of [1, 6]) {
        const nextBit = lfsr(tapPosition);
        for (let i = 0; i < 100; i++) {
            assert.ok([0, 1].includes(nextBit()));
        }
    }
});
