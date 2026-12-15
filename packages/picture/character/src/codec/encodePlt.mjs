import { validateEncodePltArgs } from '../validators/encodePlt.mjs';

export function encodePlt(hsvPalette) {
    if (__DEV__) {
        validateEncodePltArgs(hsvPalette);
    }

    return hsvPalette
        .map((hsv) => hsv.map((value) => value.toString(16).toUpperCase()).join(''))
        .join('');
}
