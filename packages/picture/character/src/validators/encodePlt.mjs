export function validateEncodePltArgs(hsvPalette) {
    if (!Array.isArray(hsvPalette)) {
        throw new TypeError('palette must be an array of HSV triplets');
    }
    if (hsvPalette.length < 1 || hsvPalette.length > 15) {
        throw new RangeError('palette must contain 1 to 15 HSV triplets');
    }
    if (
        Array.from(hsvPalette).some(
            (hsv) =>
                !Array.isArray(hsv) ||
                hsv.length !== 3 ||
                Array.from(hsv).some(
                    (value) => !Number.isInteger(value) || value < 0 || value > 15,
                ),
        )
    ) {
        throw new RangeError('each palette color must be an HSV triplet of integers from 0 to 15');
    }
}
