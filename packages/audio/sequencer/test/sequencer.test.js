import test from 'node:test';
import assert from 'node:assert/strict';
import { parse, play, stop, getPlaytime, loop } from '../src/index.mjs';

global.__DEV__ = true;

test('parse expands measures and builds events', () => {
    const kms = {
        bpm: 120,
        time: '4/4',
        value: '8',
        track: ['60,4 64,8|60|%'],
        seq: [0, 1, 0, 1],
        opt: [[{ vol: 1 }]],
    };

    const playbackData = parse(kms);
    assert.equal(playbackData.length, 1);
    assert.equal(playbackData[0].length, 3);
    assert.deepEqual(playbackData[0][0][0], [60, { dur: 0.5, vol: 1 }]);
    assert.deepEqual(playbackData[0][0][1], [64, { dur: 0.25, vol: 1 }]);
});

test('duration and repeat edge cases are exercised through parse', () => {
    const kms = {
        bpm: 60,
        track: ['60,4t 60,4. +|_,4'],
        seq: [0, 1],
        opt: [[{}]],
    };

    const playbackData = parse(kms);
    assert.equal(playbackData[0][0].length, 3);
    assert.equal(playbackData[0][0][0][1].dur, (60 / 60) * (4 / 6));
    assert.equal(playbackData[0][0][1][1].dur, (60 / 60) * (4 / (4 / 1.5)));
    assert.equal(playbackData[0][0][2][0], 60);
});

test('parse rejects invalid KMS arguments', () => {
    assert.throws(() => parse(null), /kms must be an object/);
    assert.throws(() => parse({ bpm: 0, track: [], seq: [] }), /bpm must be/);
    assert.throws(() => parse({ bpm: 120, track: [1], seq: [] }), /track must contain/);
    assert.throws(
        () => parse({ bpm: 120, track: ['60'], seq: [1], opt: [[{}]] }),
        /valid measure indices/,
    );
    assert.throws(
        () => parse({ bpm: 120, track: ['60'], seq: [0], opt: [] }),
        /option array for each track/,
    );
    assert.throws(
        () => parse({ bpm: 120, track: ['60'], seq: [0], loop: 1, opt: [[{}]] }),
        /loop must be an integer measure index/,
    );
    assert.throws(() => parse({ bpm: 120, track: ['60'], seq: '0', opt: [[{}]] }), /seq/);
    assert.throws(
        () => parse({ bpm: 120, value: 8, track: ['60'], seq: [0], opt: [[{}]] }),
        /value/,
    );
});

test('getPlaytime respects time, loop, and measure count', () => {
    assert.equal(getPlaytime({ bpm: 120, time: '3/4', seq: [0, 1, 2], loop: 1 }), 3);
    assert.throws(() => getPlaytime({ bpm: 0, seq: [] }), /bpm must be/);
});

test('getPlaytime defaults an omitted time signature to 4/4', () => {
    assert.equal(getPlaytime({ bpm: 120, seq: [0, 1] }), 4);
});

test('play advances tracks and returns the longest end time', () => {
    const calls = [];
    const synthesizer = {
        play(noteNumber, options) {
            calls.push([noteNumber, options]);
            return { end: (options.sta ?? 0) + options.dur };
        },
    };

    const playbackData = [
        [
            [
                [60, { dur: 0.5 }],
                [64, { dur: 0.25 }],
            ],
        ],
    ];

    assert.equal(
        play(
            playbackData.map(() => synthesizer),
            playbackData,
            [0],
        ),
        0.75,
    );
    assert.equal(calls.length, 2);
});

test('play and stop validate development arguments', () => {
    assert.throws(() => play('bad', [], [0], 0, 0), /synthesizers/);
    assert.throws(() => stop([{}]), /discard/);
});

test('stop discards every synthesizer', () => {
    let discarded = 0;
    stop([{ discard: () => discarded++ }, { discard: () => discarded++ }]);
    assert.equal(discarded, 2);
});

test('loop validates arguments and invokes playback', () => {
    let intervalCallback;
    let playCount = 0;
    const originalSetInterval = global.setInterval;
    global.setInterval = (callback) => {
        intervalCallback = callback;
        return 123;
    };

    try {
        const kms = { bpm: 60, time: '4/4', seq: [0], loop: 0 };
        const playbackData = [[[[60, { dur: 0.5 }]]]];
        const synthesizer = {
            play: () => {
                playCount++;
                return { end: 0.5 };
            },
        };
        assert.equal(loop([synthesizer], playbackData, kms), 123);
        assert.equal(typeof intervalCallback, 'function');
        intervalCallback();
        assert.equal(playCount, 2);
    } finally {
        global.setInterval = originalSetInterval;
    }

    assert.throws(() => loop([], [], null), /kms must be an object/);
});
