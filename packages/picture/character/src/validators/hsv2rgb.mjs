export function validateHsv2RgbArgs(h, s, v, colorDepth) {
    if (!Number.isInteger(colorDepth) || colorDepth < 4 || colorDepth > 16) {
        throw new RangeError('colorDepth must be an integer between 4 and 16');
    }
    for (const [name, value] of [
        ['h', h],
        ['s', s],
        ['v', v],
    ]) {
        if (!Number.isInteger(value) || value < 0 || value >= colorDepth) {
            throw new RangeError(`${name} must be an integer between 0 and ${colorDepth - 1}`);
        }
    }
}
