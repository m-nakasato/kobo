import { validateKmsArgs } from '../validators/kms.mjs';

export const getPlaytime = (kms) => {
    if (__DEV__) validateKmsArgs(kms);

    const time = kms.time ?? '4/4';
    const beat = time.split('/')[0];
    const numOfMeasures = kms.seq.length - (kms.loop ?? 0);
    return (60 / kms.bpm) * beat * numOfMeasures;
};
