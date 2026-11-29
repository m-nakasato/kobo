import { validateHsv2RgbArgs } from '../validators/hsv2rgb.mjs';

export function hsv2rgb(h, s, v, colorDepth = 16) {
    if (__DEV__) {
        validateHsv2RgbArgs(colorDepth);
    }

    const hue = h / colorDepth + 0.02;
    const saturation = s / (colorDepth - 1);
    const value = v / (colorDepth - 1);

    let r, g, b;
    const i = Math.floor(hue * 6);
    const f = hue * 6 - i;
    const p = value * (1 - saturation);
    const q = value * (1 - f * saturation);
    const t = value * (1 - (1 - f) * saturation);

    if (i % 6 === 0) {
        r = value;
        g = t;
        b = p;
    } else if (i % 6 === 1) {
        r = q;
        g = value;
        b = p;
    } else if (i % 6 === 2) {
        r = p;
        g = value;
        b = t;
    } else if (i % 6 === 3) {
        r = p;
        g = q;
        b = value;
    } else if (i % 6 === 4) {
        r = t;
        g = p;
        b = value;
    } else {
        r = value;
        g = p;
        b = q;
    }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}
