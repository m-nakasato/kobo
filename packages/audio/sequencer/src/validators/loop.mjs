import { validateKmsArgs } from './kms.mjs';

export function validateLoopArgs(synthesizers, playbackData, kms) {
    if (!Array.isArray(synthesizers)) throw new TypeError('synthesizers must be an array');
    if (!Array.isArray(playbackData)) throw new TypeError('playbackData must be an array');
    validateKmsArgs(kms);
}
