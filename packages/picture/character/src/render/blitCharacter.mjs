import { validateBlitCharacterArgs } from '../validators/blitCharacter.mjs';

const CHARACTER_WIDTH = 8;
const CHARACTER_HEIGHT = 8;
const PIXEL_COUNT = CHARACTER_WIDTH * CHARACTER_HEIGHT;

export function blitCharacter(target, targetWidth, pixels, palette, x, y) {
    if (__DEV__) {
        validateBlitCharacterArgs(target, targetWidth, pixels, palette, x, y, PIXEL_COUNT);
    }

    const rgbPalette = Array(16);
    for (const pixel of pixels) {
        if (pixel === 0 || rgbPalette[pixel] !== undefined) continue;

        rgbPalette[pixel] = palette[pixel];
    }

    const targetHeight = target.length / (targetWidth * 4);
    for (let row = 0; row < CHARACTER_HEIGHT; row++) {
        const targetY = y + row;
        if (targetY < 0 || targetY >= targetHeight) continue;

        for (let col = 0; col < CHARACTER_WIDTH; col++) {
            const colorIndex = pixels[row * CHARACTER_WIDTH + col];
            const rgb = rgbPalette[colorIndex];
            const targetX = x + col;
            if (colorIndex === 0 || targetX < 0 || targetX >= targetWidth) continue;

            const offset = (targetY * targetWidth + targetX) * 4;
            target[offset] = rgb[0];
            target[offset + 1] = rgb[1];
            target[offset + 2] = rgb[2];
            target[offset + 3] = 255;
        }
    }
}
