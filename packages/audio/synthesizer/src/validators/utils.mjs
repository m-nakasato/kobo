export function validateLfoArgs(audioCtx, target, depth, rate, wave) {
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

export function validateLfsrArgs(tapPosition) {
    if (!Number.isInteger(tapPosition) || ![1, 6].includes(tapPosition))
        throw new RangeError('tapPosition must be 1 or 6');
}

export function validateNum2FreqArgs(noteNumber) {
    if (typeof noteNumber !== 'number')
        throw new TypeError(`Input must be a number: ${noteNumber}`);
    if (noteNumber < 0 || noteNumber > 127)
        throw new RangeError(`MIDI note number must be between 0 and 127: ${noteNumber}`);
}

export function validateSpn2FreqArgs(spn) {
    if (typeof spn !== 'string') throw new TypeError(`SPN must be a string: ${spn}`);
    if (!spn.match(/^[A-G]#?\d$/)) throw new Error(`Invalid SPN format: ${spn}`);
}
