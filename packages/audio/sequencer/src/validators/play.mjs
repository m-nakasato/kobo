export function validatePlayArgs(synthesizers, playbackData, seq, startSeq, startTime) {
    if (!Array.isArray(synthesizers)) throw new TypeError('synthesizers must be an array');
    if (!Array.isArray(playbackData)) throw new TypeError('playbackData must be an array');
    if (!Array.isArray(seq)) throw new TypeError('seq must be an array');
    if (!Number.isInteger(startSeq) || startSeq < 0 || startSeq >= seq.length)
        throw new RangeError('startSeq must be a valid seq index');
    if (typeof startTime !== 'number' || Number.isNaN(startTime) || startTime < 0)
        throw new RangeError('startTime must be a non-negative number');
    if (
        seq.some(
            (measure) =>
                !Number.isInteger(measure) ||
                playbackData.some((track) => measure < 0 || measure >= track.length),
        )
    )
        throw new RangeError('seq must contain valid measure indices');
}
