export function validateBitsPerPixel(bitsPerPixel) {
    if (![2, 3, 4].includes(bitsPerPixel)) {
        throw new Error('Expected bitsPerPixel to be 2, 3, or 4');
    }
}
