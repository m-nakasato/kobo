import test from 'node:test';
import assert from 'node:assert/strict';
import { num2freq } from '../../src/utils/num2freq.mjs';

global.__DEV__ = true;

test('num2freq converts MIDI boundaries', () => {
    assert.strictEqual(num2freq(69), 440);
    assert.strictEqual(num2freq(0), 55 * 2 ** ((0 - 33) / 12));
});

test('num2freq rejects invalid values', () => {
    assert.throws(() => num2freq('69'), /Input must be a number/);
    assert.throws(() => num2freq(-1), /MIDI note number must be between/);
    assert.throws(() => num2freq(128), RangeError);
});
