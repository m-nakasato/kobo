import { validateReadPltArgs } from '../validators/readPlt.mjs';

export function readPlt(encoded) {
    if (__DEV__) {
        validateReadPltArgs(encoded);
    }

    return encoded
        .match(/.{3}/g)
        .map((hsv) => Array.from(hsv, (digit) => Number.parseInt(digit, 16)));
}
