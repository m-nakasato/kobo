import { validateWritePltArgs } from '../validators/writePlt.mjs';

export function writePlt(hsvPalette) {
    if (__DEV__) {
        validateWritePltArgs(hsvPalette);
    }

    return hsvPalette
        .map((hsv) => hsv.map((value) => value.toString(16).toUpperCase()).join(''))
        .join('');
}
