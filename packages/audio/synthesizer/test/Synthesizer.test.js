import test from 'node:test';
import assert from 'node:assert/strict';
import { Synthesizer, Wave } from '../src/index.mjs';

global.__DEV__ = true;

test('Synthesizer.envelope schedules attack, sustain, release', () => {
    const calls = [];
    const gain = {
        setValueAtTime: (...args) => calls.push(['set', ...args]),
        linearRampToValueAtTime: (...args) => calls.push(['ramp', ...args]),
    };

    Synthesizer.envelope(gain, 10, 12, 0.8, [0.1, 0.2, 0.5, 0.3]);
    assert.equal(calls[0][0], 'set');
    assert.equal(calls[0][2], 10);
    assert.equal(calls[1][1], 0.8);
    assert.equal(calls[1][2], 10.1);
    assert.equal(calls[2][1], 0.4);
    assert.ok(Math.abs(calls[2][2] - 10.3) < 1e-10);
    assert.equal(calls[3][1], 0.4);
    assert.equal(calls[3][2], 11.7);
    assert.equal(calls[4][1], 0);
    assert.equal(calls[4][2], 12);
});

test('Synthesizer.envelope validates method arguments', () => {
    const gain = {
        setValueAtTime() {},
        linearRampToValueAtTime() {},
    };
    assert.throws(() => Synthesizer.envelope(null, 0, 1, 1, []), /gain/);
    assert.throws(() => Synthesizer.envelope(gain, -1, 1, 1, []), /startTime/);
    assert.throws(() => Synthesizer.envelope(gain, 0, -1, 1, []), /endTime/);
    assert.throws(() => Synthesizer.envelope(gain, 0, 1, -1, []), /volume/);
    assert.throws(() => Synthesizer.envelope(gain, 0, 1, 1, [1, 'bad']), /envelope/);
});

test('Synthesizer and Wave validate public constructor arguments', () => {
    assert.throws(() => new Synthesizer(null, [], () => {}), /audioCtx/);
    assert.throws(() => new Synthesizer({}, [], () => {}), /waves/);
    assert.throws(() => new Synthesizer({}, [{}], null), /lfo/);
    assert.throws(
        () => new Wave({}, { generateSource: () => [], createSourceNode: () => ({}) }, undefined),
        /material/,
    );
});

test('Wave validates getSourceNode arguments', () => {
    const wave = new Wave({}, { generateSource: () => [], createSourceNode: () => ({}) }, []);
    assert.throws(() => wave.getSourceNode('69'), /noteNumber/);
    assert.throws(() => wave.getSourceNode(128), /noteNumber/);
});

test('Synthesizer.play validates options and plays a source', () => {
    const originalGainNode = global.GainNode;
    const gainNode = {
        gain: {
            setValueAtTime() {},
            linearRampToValueAtTime() {},
        },
        connect() {
            return this;
        },
        disconnect() {},
    };
    global.GainNode = class {
        constructor() {
            return gainNode;
        }
    };

    try {
        const source = {
            detune: {
                value: 0,
                linearRampToValueAtTime() {},
            },
            connect() {
                return gainNode;
            },
            start() {},
            stop() {},
            disconnect() {},
            onended: null,
            buffer: new ArrayBuffer(1),
        };
        const wave = { getSourceNode: () => source };
        const audioCtx = { currentTime: 1, destination: {} };
        const synthesizer = new Synthesizer(audioCtx, [wave], () => {}, null);

        assert.deepEqual(synthesizer.play(69, { dur: 0.5, sta: 2, vol: 0.8 }), {
            end: 2.5,
        });

        assert.throws(() => synthesizer.play(-1), /Invalid note number/);
        assert.throws(() => synthesizer.play(69, { mod: 2 }), /Invalid mode/);

        synthesizer.discard();
        source.onended?.();
    } finally {
        global.GainNode = originalGainNode;
    }
});
