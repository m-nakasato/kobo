import { validateKmsArgs } from './kms.mjs';

export function validateParseArgs(kms) {
    validateKmsArgs(kms);
    if (!Array.isArray(kms.track))
        throw new TypeError('track must be a non-empty array of strings');
    if (!Array.isArray(kms.seq)) throw new TypeError('seq must be a non-empty array');
    if (!Array.isArray(kms.opt))
        throw new TypeError('opt must contain a non-empty option array for each track');
}
