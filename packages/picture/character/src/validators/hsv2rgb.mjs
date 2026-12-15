export function validateHsv2RgbArgs(colorDepth) {
    if (!Number.isInteger(colorDepth) || colorDepth < 4 || colorDepth > 16) {
        throw new RangeError('colorDepth must be an integer between 4 and 16');
    }
}
