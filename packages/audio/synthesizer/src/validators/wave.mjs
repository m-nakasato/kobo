export function validateWaveArgs(audioCtx, strategy, material, helper) {
    if (audioCtx === null || typeof audioCtx !== 'object')
        throw new TypeError('audioCtx must be an object');
    if (
        strategy === null ||
        typeof strategy !== 'object' ||
        typeof strategy.generateSource !== 'function' ||
        typeof strategy.createSourceNode !== 'function'
    )
        throw new TypeError('strategy must provide generateSource and createSourceNode');
    if (material === undefined) throw new TypeError('material is required');
    if (helper !== undefined && typeof helper !== 'function')
        throw new TypeError('helper must be a function');
}

export function validateNoiseWaveArgs(periods, audioCtx, randomNumberGenerator) {
    if (
        !Array.isArray(periods) ||
        periods.length === 0 ||
        periods.some((period) => !Number.isInteger(period) || period < 1)
    )
        throw new TypeError('periods must be a non-empty array of positive integers');
    if (audioCtx === null || typeof audioCtx !== 'object')
        throw new TypeError('audioCtx must be an object');
    if (typeof randomNumberGenerator !== 'function')
        throw new TypeError('randomNumberGenerator must be a function');
}

export function validatePresetWaveArgs(type) {
    if (!['sine', 'square', 'sawtooth', 'triangle'].includes(type))
        throw new TypeError('type must be a valid oscillator type');
}

export function validateTableWaveArgs(table, audioCtx) {
    if (typeof table !== 'string' || !/^[0-9a-fA-F]+$/.test(table))
        throw new TypeError('table must be a hexadecimal string');
    if (audioCtx === null || typeof audioCtx !== 'object')
        throw new TypeError('audioCtx must be an object');
}

export function validateCreateSourceNodeArgs(audioCtx, source, noteNumber) {
    if (audioCtx === null || typeof audioCtx !== 'object')
        throw new TypeError('audioCtx must be an object');
    if (source === null || source === undefined) throw new TypeError('source is required');
    if (typeof noteNumber !== 'number') throw new TypeError('noteNumber must be a number');
    if (!Number.isInteger(noteNumber) || noteNumber < 0 || noteNumber > 127)
        throw new RangeError('noteNumber must be an integer from 0 to 127');
}

export function validateGetSourceNodeArgs(noteNumber) {
    if (typeof noteNumber !== 'number') throw new TypeError('noteNumber must be a number');
    if (!Number.isInteger(noteNumber) || noteNumber < 0 || noteNumber > 127)
        throw new RangeError('noteNumber must be an integer from 0 to 127');
}
