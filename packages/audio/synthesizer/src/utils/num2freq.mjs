import { validateNum2FreqArgs } from '../validators/utils.mjs';

export function num2freq(noteNumber) {
    if (__DEV__) validateNum2FreqArgs(noteNumber);
    return 55 * 2 ** ((noteNumber - 33) / 12);
}
