import { createParser } from './createParser.mjs';
import { buildEvent } from './buildEvent.mjs';
import { validateParseArgs } from '../validators/parse.mjs';

export const parse = (kms) => {
    if (__DEV__) validateParseArgs(kms);

    const parseEvent = createParser(',');
    const parseMeasure = createParser(' ', '+', parseEvent);
    const parseTrack = createParser('|', '%', parseMeasure);

    return kms.track.map((trackString, tid) =>
        parseTrack(trackString).map((measure) =>
            measure.map((event) => buildEvent(event, kms.bpm, kms.opt[tid], kms.value)),
        ),
    );
};
