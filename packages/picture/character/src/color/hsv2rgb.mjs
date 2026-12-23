import { validateHsv2RgbArgs } from '../validators/hsv2rgb.mjs';

export function hsv2rgb(h, s, v, colorDepth = 16) {
    if (__DEV__) {
        validateHsv2RgbArgs(h, s, v, colorDepth);
    }

    const hue = h / colorDepth + 0.02;
    const saturation = s / (colorDepth - 1);
    const value = v / (colorDepth - 1);

    let r, g, b;
    const hueSectorPosition = hue * 6;
    const hueSectorIndex = Math.floor(hueSectorPosition);
    const hueSectorFraction = hueSectorPosition - hueSectorIndex;
    const minimumChannelValue = value * (1 - saturation);
    const descendingChannelValue = value * (1 - hueSectorFraction * saturation);
    const ascendingChannelValue = value * (1 - (1 - hueSectorFraction) * saturation);

    if (hueSectorIndex % 6 === 0) {
        r = value;
        g = ascendingChannelValue;
        b = minimumChannelValue;
    } else if (hueSectorIndex % 6 === 1) {
        r = descendingChannelValue;
        g = value;
        b = minimumChannelValue;
    } else if (hueSectorIndex % 6 === 2) {
        r = minimumChannelValue;
        g = value;
        b = ascendingChannelValue;
    } else if (hueSectorIndex % 6 === 3) {
        r = minimumChannelValue;
        g = descendingChannelValue;
        b = value;
    } else if (hueSectorIndex % 6 === 4) {
        r = ascendingChannelValue;
        g = minimumChannelValue;
        b = value;
    } else {
        r = value;
        g = minimumChannelValue;
        b = descendingChannelValue;
    }
    return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}
