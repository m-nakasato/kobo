import { validateEncodeChrArgs } from '../validators/encodeChr.mjs';

export function encodeChr(data, bitsPerPixel = 4) {
    if (__DEV__) {
        validateEncodeChrArgs(data, bitsPerPixel);
    }

    const bytes = new Uint8Array((64 * bitsPerPixel) / 8);
    for (let i = 0; i < data.length; i++) {
        const value = Number.parseInt(data[i], 16);

        for (let bit = 0; bit < bitsPerPixel; bit++) {
            const bitOffset = i * bitsPerPixel + bit;
            const bitValue = (value >> (bitsPerPixel - 1 - bit)) & 1;

            if (bitValue) {
                bytes[Math.floor(bitOffset / 8)] |= 1 << (7 - (bitOffset % 8));
            }
        }
    }

    return bytes.toBase64({ omitPadding: true });
}
