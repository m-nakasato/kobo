export const play = (synthesizers, playbackData, seq, startSeq = 0, startTime = 0) => {
    if (__DEV__) {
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

    let end = 0;
    playbackData.forEach((track, tid) => {
        let nextTime = startTime;
        for (let i = startSeq; i < seq.length; i++) {
            track[seq[i]].forEach((event) => {
                if (event[0] != '_') {
                    if (nextTime != 0) event[1].sta = nextTime;
                    nextTime = synthesizers[tid].play(...event).end;
                } else {
                    nextTime += event[1].dur;
                }
            });
        }
        if (end < nextTime) end = nextTime;
    });
    return end;
};
