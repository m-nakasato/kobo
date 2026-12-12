import { validateDecodePltArgs } from '../validators/decodePlt.mjs';

export function decodePlt(encoded) {
    if (__DEV__) {
        validateDecodePltArgs(encoded);
    }

    return encoded
        .match(/.{3}/g)
        .map((hsv) => Array.from(hsv, (digit) => Number.parseInt(digit, 16)));
}
