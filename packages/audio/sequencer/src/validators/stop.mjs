export function validateStopArgs(synthesizers) {
    if (!Array.isArray(synthesizers)) {
        throw new TypeError('synthesizers must be an array');
    }
    if (
        synthesizers.some(
            (synth) =>
                synth === null || typeof synth !== 'object' || typeof synth.discard !== 'function',
        )
    ) {
        throw new TypeError('each synthesizer must provide discard()');
    }
}
