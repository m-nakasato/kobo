import { validateBitsPerPixel } from './bitsPerPixel.mjs';

export function validateDecodeChrArgs(base64Str, bitsPerPixel) {
    validateBitsPerPixel(bitsPerPixel);

    if (typeof base64Str !== 'string' || !/^[A-Za-z0-9+/]+$/.test(base64Str)) {
        throw new Error('Invalid Base64 character data');
    }
}

export function validateDecodeChrByteLength(bytes, bitsPerPixel) {
    const expectedBytes = (64 * bitsPerPixel) / 8;

    if (bytes.length !== expectedBytes) {
        throw new Error(`Expected ${expectedBytes} bytes of character data`);
    }
}
