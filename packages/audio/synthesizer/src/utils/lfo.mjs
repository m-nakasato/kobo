export function lfo(audioCtx, target, depth, rate = 5, wave = 'sine') {
    if (__DEV__) {
        if (audioCtx === null || typeof audioCtx !== 'object')
            throw new TypeError('audioCtx must be an object');
        if (target === null || typeof target !== 'object')
            throw new TypeError('target must be an object');
        if (typeof depth !== 'number' || Number.isNaN(depth) || depth < 0)
            throw new RangeError('depth must be a non-negative number');
        if (typeof rate !== 'number' || Number.isNaN(rate) || rate <= 0)
            throw new RangeError('rate must be a positive number');
        if (typeof wave !== 'string') throw new TypeError('wave must be a string');
    }

    let lfo = new OscillatorNode(audioCtx, { 'frequency': rate, 'type': wave });
    lfo.start();
    let gainNode = new GainNode(audioCtx, { 'gain': depth });
    lfo.connect(gainNode).connect(target);
}
