import { repeat } from '../parser/repeat.mjs';

export function validateParseArgs(kms) {
    if (kms === null || typeof kms !== 'object') {
        throw new TypeError('kms must be an object');
    }
    if (!Number.isInteger(kms.bpm) || kms.bpm < 1 || kms.bpm > 300) {
        throw new RangeError('bpm must be an integer from 1 to 300');
    }
    if (!Array.isArray(kms.track) || kms.track.length === 0) {
        throw new TypeError('track must be a non-empty array of strings');
    }
    if (kms.track.some((track) => typeof track !== 'string')) {
        throw new TypeError('track must contain only strings');
    }
    if (!Array.isArray(kms.seq) || kms.seq.length === 0) {
        throw new TypeError('seq must be a non-empty array');
    }
    const tracks = kms.track.map((track) => repeat(track.split('|'), '%'));
    if (tracks.some((track) => track.length !== tracks[0].length)) {
        throw new RangeError('all tracks must contain the same number of measures');
    }
    if (
        kms.seq.some(
            (measure) => !Number.isInteger(measure) || measure < 0 || measure >= tracks[0].length,
        )
    ) {
        throw new RangeError('seq must contain valid measure indices');
    }
    if (kms.loop !== undefined) {
        if (!Number.isInteger(kms.loop) || kms.loop < 0 || kms.loop >= kms.seq.length) {
            throw new RangeError('loop must be an integer measure index');
        }
    }
    if (kms.value !== undefined && typeof kms.value !== 'string') {
        throw new TypeError('value must be a string');
    }
    if (
        !Array.isArray(kms.opt) ||
        kms.opt.length !== kms.track.length ||
        kms.opt.some((options) => !Array.isArray(options) || options.length === 0)
    ) {
        throw new TypeError('opt must contain a non-empty option array for each track');
    }
}
