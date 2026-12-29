import test from 'node:test';
import assert from 'node:assert/strict';
import { lfo } from '../../src/utils/lfo.mjs';

global.__DEV__ = true;

test('lfo validates arguments and connects oscillator gain', () => {
    const originalOscillatorNode = global.OscillatorNode;
    const originalGainNode = global.GainNode;
    const gainTarget = {};

    global.OscillatorNode = class {
        constructor(audioCtx, options) {
            this.options = options;
        }
        start() {}
        connect(target) {
            return target;
        }
    };
    global.GainNode = class {
        constructor(audioCtx, options) {
            this.options = options;
            this.connect = (target) => {
                gainTarget.connected = target;
                return target;
            };
        }
    };

    try {
        lfo({}, gainTarget, 0.25, 5, 'triangle');
        assert.throws(() => lfo(null, {}, 1), /audioCtx/);
        assert.throws(() => lfo({}, null, 1), /target/);
        assert.throws(() => lfo({}, {}, -1), /depth/);
        assert.throws(() => lfo({}, {}, 1, 0), /rate/);
        assert.throws(() => lfo({}, {}, 1, 5, null), /wave/);
    } finally {
        global.OscillatorNode = originalOscillatorNode;
        global.GainNode = originalGainNode;
    }
});
