export function validateBlitCharacterArgs(
    target,
    targetWidth,
    pixels,
    palette,
    x,
    y,
    flipH,
    flipV,
    pixelCount,
) {
    if (!(target instanceof Uint8ClampedArray) || target.length === 0) {
        throw new TypeError('target must be a non-empty Uint8ClampedArray');
    }
    if (
        !Number.isInteger(targetWidth) ||
        targetWidth < 1 ||
        target.length % (targetWidth * 4) !== 0
    ) {
        throw new RangeError('targetWidth must match the RGBA target buffer');
    }
    if (!Array.isArray(pixels) && !ArrayBuffer.isView(pixels)) {
        throw new TypeError('pixels must be an array or typed array');
    }
    if (
        pixels.length !== pixelCount ||
        !Array.from(pixels).every(
            (pixel) => Number.isInteger(pixel) && pixel >= 0 && pixel < 16,
        )
    ) {
        throw new RangeError('pixels must contain 64 integer indices from 0 to 15');
    }
    if (!Array.isArray(palette)) {
        throw new TypeError('palette must be an array of RGB triplets');
    }
    if (!Number.isInteger(x) || !Number.isInteger(y)) {
        throw new TypeError('x and y must be integer pixel coordinates');
    }
    if (![0, 1].includes(flipH) || ![0, 1].includes(flipV)) {
        throw new RangeError('flipH and flipV must be 0 or 1');
    }

    const validatedPaletteEntries = new Set();
    for (const pixel of pixels) {
        if (pixel === 0 || validatedPaletteEntries.has(pixel)) continue;
        validatedPaletteEntries.add(pixel);

        const rgb = palette[pixel];
        if (
            (!Array.isArray(rgb) && !ArrayBuffer.isView(rgb)) ||
            rgb.length !== 3
        ) {
            throw new RangeError(`palette entry ${pixel} must be an RGB triplet`);
        }
        for (const channel of rgb) {
            if (!Number.isInteger(channel) || channel < 0 || channel > 255) {
                throw new RangeError(`palette entry ${pixel} must be an RGB triplet`);
            }
        }
    }
}
