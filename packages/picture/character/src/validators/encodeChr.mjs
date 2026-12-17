import { validateBitsPerPixel } from './bitsPerPixel.mjs';

export function validateEncodeChrArgs(data, bitsPerPixel) {
    validateBitsPerPixel(bitsPerPixel);
    const maxValue = (1 << bitsPerPixel) - 1;

    if (
        !Array.isArray(data) ||
        data.length !== 64 ||
        data.some(
            (pixel) =>
                typeof pixel !== 'string' ||
                !/^[0-9A-F]$/.test(pixel) ||
                Number.parseInt(pixel, 16) > maxValue,
        )
    ) {
        throw new Error(`Expected 64 hexadecimal pixel values from 0 to ${maxValue}`);
    }
}
