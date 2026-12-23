import { validateStopArgs } from '../validators/stop.mjs';

export const stop = (synthesizers) => {
    if (__DEV__) validateStopArgs(synthesizers);

    synthesizers.forEach((synth) => synth.discard());
};
