export function validateSynthesizerArgs(audioCtx, waves, lfo, analyserNode) {
    if (audioCtx === null || typeof audioCtx !== 'object')
        throw new TypeError('audioCtx must be an object');
    if (!Array.isArray(waves) || waves.length === 0)
        throw new TypeError('waves must be a non-empty array');
    if (typeof lfo !== 'function') throw new TypeError('lfo must be a function');
    if (analyserNode !== undefined && analyserNode !== null && typeof analyserNode !== 'object')
        throw new TypeError('analyserNode must be an object or null');
}
