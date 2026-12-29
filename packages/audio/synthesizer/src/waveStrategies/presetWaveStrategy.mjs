import { num2freq } from '../utils/num2freq.mjs';
import { validatePresetWaveArgs, validateCreateSourceNodeArgs } from '../validators/wave.mjs';

export const presetWaveStrategy = {
    generateSource: (type) => {
        if (__DEV__) validatePresetWaveArgs(type);
        return type;
    },
    createSourceNode: (audioCtx, source, noteNumber) => {
        if (__DEV__) validateCreateSourceNodeArgs(audioCtx, source, noteNumber);
        return new OscillatorNode(audioCtx, {
            'type': source,
            'frequency': num2freq(noteNumber),
        });
    },
};
