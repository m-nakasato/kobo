import { validateKmsArgs } from '../validators/kms.mjs';

export const getPlaytime = (kms) => {
    if (__DEV__) validateKmsArgs(kms);
    if (!Array.isArray(kms.seq)) throw new TypeError('seq must be a non-empty array');

    const beat = kms.time.split('/')[0];
    const numOfMeasures = kms.seq.length - (kms.loop ?? 0);
    return (60 / kms.bpm) * beat * numOfMeasures;
};
