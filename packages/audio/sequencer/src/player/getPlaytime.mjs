export const getPlaytime = (kms) => {
    if (__DEV__) {
        if (kms === null || typeof kms !== 'object') throw new TypeError('kms must be an object');
        if (!Number.isInteger(kms.bpm) || kms.bpm <= 0)
            throw new RangeError('bpm must be a positive integer');
        if (!Array.isArray(kms.seq)) throw new TypeError('seq must be an array');
    }

    const time = kms.time ?? '4/4';
    if (__DEV__) {
        if (typeof time !== 'string' || !/^[1-9]\d*\/[1-9]\d*$/.test(time))
            throw new TypeError('time must be a fraction string');
        if (
            kms.loop !== undefined &&
            (!Number.isInteger(kms.loop) || kms.loop < 0 || kms.loop >= kms.seq.length)
        )
            throw new RangeError('loop must be a valid seq index');
    }

    const beat = time.split('/')[0];
    const numOfMeasures = kms.seq.length - (kms.loop ?? 0);
    return (60 / kms.bpm) * beat * numOfMeasures;
};
