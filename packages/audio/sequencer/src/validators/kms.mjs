import { repeat } from '../parser/repeat.mjs';

export function validateKmsArgs(kms) {
    if (kms === null || typeof kms !== 'object') {
        throw new TypeError('kms must be an object');
    }
    if (!Number.isInteger(kms.bpm) || kms.bpm < 1 || kms.bpm > 300) {
        throw new RangeError('bpm must be an integer from 1 to 300');
    }
    if (
        kms.time !== undefined &&
        (typeof kms.time !== 'string' || !/^(2|3|4)\/4$/.test(kms.time))
    ) {
        throw new TypeError("time must be '2/4', '3/4', or '4/4'");
    }
    if (
        kms.value !== undefined &&
        (typeof kms.value !== 'string' || !/^(1|2|4|8|16|32)\.?t?$/.test(kms.value))
    ) {
        throw new TypeError('value must be a valid note value');
    }
    if (kms.loop !== undefined && (!Number.isInteger(kms.loop) || kms.loop < 0)) {
        throw new RangeError('loop must be an integer measure index');
    }
    if (kms.track !== undefined) {
        if (!Array.isArray(kms.track) || kms.track.length === 0) {
            throw new TypeError('track must be a non-empty array of strings');
        }
        if (kms.track.some((track) => typeof track !== 'string')) {
            throw new TypeError('track must contain only strings');
        }
        const tracks = kms.track.map((track) => repeat(track.split('|'), '%'));
        if (tracks.some((track) => track.length !== tracks[0].length)) {
            throw new RangeError('all tracks must contain the same number of measures');
        }
        if (
            kms.seq !== undefined &&
            kms.seq.some(
                (measure) =>
                    !Number.isInteger(measure) || measure < 0 || measure >= tracks[0].length,
            )
        ) {
            throw new RangeError('seq must contain valid measure indices');
        }
    } else if (
        kms.seq !== undefined &&
        kms.seq.some((measure) => !Number.isInteger(measure) || measure < 0)
    ) {
        throw new RangeError('seq must contain valid measure indices');
    }
    if (kms.seq !== undefined) {
        if (!Array.isArray(kms.seq) || kms.seq.length === 0) {
            throw new TypeError('seq must be a non-empty array');
        }
        if (kms.loop !== undefined && kms.loop >= kms.seq.length) {
            throw new RangeError('loop must be an integer measure index');
        }
    }
    if (
        kms.opt !== undefined &&
        (!Array.isArray(kms.opt) ||
            kms.opt.length !== kms.track?.length ||
            kms.opt.some((options) => !Array.isArray(options) || options.length === 0))
    ) {
        throw new TypeError('opt must contain a non-empty option array for each track');
    }
}
