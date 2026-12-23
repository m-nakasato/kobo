import { play } from './play.mjs';
import { getPlaytime } from './getPlaytime.mjs';

export const loop = (synthesizers, playbackData, kms) => {
    if (__DEV__) {
        if (!Array.isArray(synthesizers)) throw new TypeError('synthesizers must be an array');
        if (!Array.isArray(playbackData)) throw new TypeError('playbackData must be an array');
        if (kms === null || typeof kms !== 'object') throw new TypeError('kms must be an object');
        if (!Array.isArray(kms.seq)) throw new TypeError('seq must be an array');
    }

    let nextStartTime = play(synthesizers, playbackData, kms.seq);
    const playtime = getPlaytime(kms);
    console.log('playtime:', playtime, 'sec');
    return setInterval(
        () => {
            nextStartTime = play(synthesizers, playbackData, kms.seq, kms.loop, nextStartTime);
        },
        (playtime - 1) * 1000,
    );
};
