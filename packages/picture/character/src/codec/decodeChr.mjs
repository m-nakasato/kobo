import {
    validateDecodeChrArgs,
    validateDecodeChrByteLength,
} from '../validators/decodeChr.mjs';

export function decodeChr(base64Str, bitsPerPixel = 4) {
    if (__DEV__) {
        validateDecodeChrArgs(base64Str, bitsPerPixel);
    }

    const bytes = Uint8Array.fromBase64(base64Str, {
        lastChunkHandling: 'loose',
    });
    if (__DEV__) {
        validateDecodeChrByteLength(bytes, bitsPerPixel);
    }

    const values = [];
    for (let i = 0; i < 64; i++) {
        let value = 0;

        for (let bit = 0; bit < bitsPerPixel; bit++) {
            const bitOffset = i * bitsPerPixel + bit;
            const bitInByte = 7 - (bitOffset % 8);

            value = (value << 1) | ((bytes[Math.floor(bitOffset / 8)] >> bitInByte) & 1);
        }

        values.push(value);
    }

    return values;
}
