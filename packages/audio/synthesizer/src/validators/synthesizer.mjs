export function validateSynthesizerArgs(audioCtx, waves, lfo, analyserNode) {
    if (audioCtx === null || typeof audioCtx !== 'object')
        throw new TypeError('audioCtx must be an object');
    if (!Array.isArray(waves) || waves.length === 0)
        throw new TypeError('waves must be a non-empty array');
    if (typeof lfo !== 'function') throw new TypeError('lfo must be a function');
    if (analyserNode !== undefined && analyserNode !== null && typeof analyserNode !== 'object')
        throw new TypeError('analyserNode must be an object or null');
}

export function validateEnvelopeArgs(gain, startTime, endTime, volume, envelope) {
    if (gain === null || typeof gain !== 'object') throw new TypeError('gain must be an object');
    if (typeof startTime !== 'number' || Number.isNaN(startTime) || startTime < 0)
        throw new RangeError('startTime must be a non-negative number');
    if (typeof endTime !== 'number' || Number.isNaN(endTime) || endTime < startTime)
        throw new RangeError('endTime must not be earlier than startTime');
    if (typeof volume !== 'number' || Number.isNaN(volume) || volume < 0)
        throw new RangeError('volume must be a non-negative number');
    if (!Array.isArray(envelope) || envelope.length > 4)
        throw new TypeError('envelope must be an array with at most four values');
    if (envelope.some((value) => typeof value !== 'number' || Number.isNaN(value) || value < 0))
        throw new RangeError('envelope values must be non-negative numbers');
}
