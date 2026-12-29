import { validateGetSourceNodeArgs, validateWaveArgs } from './validators/wave.mjs';

export class Wave {
    #audioCtx;
    #strategy;
    #source;
    constructor(audioCtx, strategy, material, helper) {
        if (__DEV__) validateWaveArgs(audioCtx, strategy, material, helper);
        this.#audioCtx = audioCtx;
        this.#strategy = strategy;
        this.#source = strategy.generateSource(material, audioCtx, helper);
    }
    getSourceNode(noteNumber) {
        if (__DEV__) validateGetSourceNodeArgs(noteNumber);
        return this.#strategy.createSourceNode(this.#audioCtx, this.#source, noteNumber);
    }
}
