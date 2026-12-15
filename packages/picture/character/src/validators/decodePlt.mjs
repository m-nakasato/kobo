export function validateDecodePltArgs(encoded) {
    if (typeof encoded !== 'string') {
        throw new TypeError('palette must be a hexadecimal HSV string');
    }
    if (!/^(?:[0-9a-fA-F]{3}){1,15}$/.test(encoded)) {
        throw new RangeError('palette must contain 1 to 15 hexadecimal HSV triplets');
    }
}
