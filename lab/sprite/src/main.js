import {
    Synthesizer,
    Wave,
    presetWaveStrategy,
    noiseWaveStrategy,
    // lfo,
} from '@m-nakasato/kobo-audio/synthesizer';

import { parse, loop, stop } from '@m-nakasato/kobo-audio/sequencer';

import { decodeChr, decodePlt, hsv2rgb, blitCharacter } from '@m-nakasato/kobo-picture/character';

const kms = {
    bpm: 100,
    value: '16',
    time: '4/4',
    loop: 1,
    track: [
        '76 + _ 76 _ 72 76 _ 79 _,8. 67 _,8.|72 _,8 67 _,8 64 _ _ 69 _ 71 _ 70 69 _|67,8t,1 76,8t,1 79,8t,1 81 _ 77 79 _ 76 _ 72 74 71 _,8|_,8 79 78 77 75 _ 76 _ 68 69 72 _ 69 72 74|_,8 79 78 77 75 _ 76 _ 84 _ 84 84 _,8.|_,8 79 78 77 75 _ 76 _ 68 69 72 _ 69 72 74|_,8 75 _,8 74 _,8 72 _,8. _,4|72 + _ 72 _ 72 74 _ 76 72 _ 69 67 _,8.|72 + _ 72 _ 72 74 76 _,2|76 72 _ 67 _,8 68 _ 69 77 _ 77 69 _,8.|71,8t,1 81,8t,1 + 81,8t,1 79,8t,1 77,8t,1 76 72 _ 69 67 _,8.|71 77 _ 77 77,8t,1 76,8t,1 74,8t,1 72 _,8. _,4',
        '66 + _ 66 _ 66 + _ 71 _,8. _,4|64 _,8 60 _,8 55 _ _ 60 _ 62 _ 61 60 _|60,8t,1 67,8t,1 71,8t,1 72 _ 69 71 _ 69 _ 64 65 62 _,8|_,8 76 75 74 71 _ 72 _ 64 65 67 _ 60 64 65|_,8 76 75 74 71 _ 72 _ 77 _ 77 77 _,8.|_,8 76 75 74 71 _ 72 _ 64 65 67 _ 60 64 65|_,8 68 _,8 65 _,8 64 _,8. _,4|68 + _ 68 _ 68 70 _ 67 64 _ 64 60 _,8.|68 + _ 68 _ 68 70 67 _,2|72 69 _ 64 _,8 64 _ 65 72 _ 72 65 _,8.|67,8t,1 77,8t,1 + 77,8t,1 76,8t,1 74,8t,1 72 69 _ 65 64 _,8.|67 74 _ 74 74,8t,1 72,8t,1 71,8t,1 67 64 _ 64 60 _,8.',
        '50 + _ 50 _ 50 + _ 67 _,8. 55 _,8.|55 _,8 52 _,8 48 _ _ 53 _ 55 _ 54 53 _|52,8t 60,8t 64,8t 65 _ 62 64 _ 60 _ 57 59 55 _,8|48 _,8 55 _,8 60 _ 53 _,8 60 60 + 53 _|48 _,8 52 _,8 55 60 _ 79 _ 79 79 _ 55 _|48 _,8 55 _,8 60 _ 53 _,8 60 60 + 53 _|48 _ 56 _,8 58 _,8 60 _,8 55 55 _ 48 _|44 _,8 51 _,8 56 _ 55 _,8 48 _,8 43 _|%|48 _,8 54 55 _ 60 _ 53 _ 53 _ 60 + 53 _|50 _,8 53 55 _ 59 _ 55 _ 55 _ 60 + 55 _|55 _,8 55 55,8t 57,8t 59,8t 60 _ 55 _ 48 _,8.',
        '11 _ 11,16,1 11 _ 11,16,1 11 _ 11 _,8 11 _ 11,16,1 + +|2,16,3 _ 11,16,1 11,16,2 11 _ 11,16,1 11,16,2 2,16,3 _ 11,16,1 11,16,2 11 _ 11,16,1 11,16,2|%|%2|%2|11 _,8 11 _,8 11 _ 11 _,8 11 _ 11,16,1 + +|%|11,16,1 _,8 11,16,1 11 _ 11,16,1 _ 11,16,1 _,8 11,16,1 11 _ 11,16,1 _|%|%',
    ],
    seq: [
        0, 1, 2, 1, 2, 3, 4, 5, 6, 3, 4, 5, 6, 7, 8, 7, 0, 1, 2, 1, 2, 9, 10, 9, 11, 9, 10, 9, 11,
        7, 8, 7, 0, 9, 10, 9, 11,
    ],
    opt: [
        [
            { env: [0.01, 0.09, 0.75, 0.05], vol: 0.4 },
            { env: [0.01, 0, 1, 0.18], vol: 0.4 }, // triplet
        ],
        [
            { env: [0.01, 0.09, 0.75, 0.05], vol: 0.4 },
            { env: [0.01, 0, 1, 0.18], vol: 0.4 }, // triplet
        ],
        [{ env: [0.01, 0.09, 1, 0.05], vol: 0.4 }],
        [
            { env: [0, 0.09, 0, 0.05], vol: 0.4 },
            { env: [0.01, 0.01, 0, 0], vol: 0.4 }, // closed hi-hat
            { env: [0.01, 0.01, 0, 0], vol: 0.4, swg: 1 }, // closed hi-hat swing
            { env: [0, 0.02, 0, 0.13], vol: 0.4 }, // bass drum
        ],
    ],
};

const AudioContext = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioContext();

const FC_PERIODS = [4068, 2034, 1016, 762, 508, 380, 254, 202, 160, 128, 96, 64, 32, 16, 8, 4];
let periods = [
    ...new Set(FC_PERIODS.map((fcp) => Math.round((audioCtx.sampleRate / 1789772.5) * fcp))),
].filter(Boolean);

const synthesizers = [
    new Synthesizer(audioCtx, [new Wave(audioCtx, presetWaveStrategy, 'square')]),
    new Synthesizer(audioCtx, [new Wave(audioCtx, presetWaveStrategy, 'square')]),
    new Synthesizer(audioCtx, [new Wave(audioCtx, presetWaveStrategy, 'triangle')]),
    new Synthesizer(audioCtx, [new Wave(audioCtx, noiseWaveStrategy, periods)]),
];

let playID = null;

document.querySelector('#play').onclick = () => {
    const playbackData = parse(kms);
    console.log(playbackData);
    playID = loop(synthesizers, playbackData, kms);
};

document.querySelector('#stop').onclick = () => {
    clearInterval(playID);
    stop(synthesizers);
};

// document.getElementById('resume').onclick = async () => {
//     if (audioCtx.state === 'suspended') {
//         await audioCtx.resume();
//         console.log('AudioContext resumed');
//     }
// };

/* cspell:disable */
const CHR = (
    'AAAAAAAAAAAAAAAAAAAAAAAAAAEAAAESAAASIwABIzQ' +
    'AAAAAAAAAAAAAAAAAAAAABERAAAlIhAAZYMQAERERAA' +
    'ABI0RAEzREQBM0R4B5RHeHqUR5h6dESZB3dJlARHd0Q' +
    'REREQERERECHiEQASUhAAElImgB3mZoAp3d6AEREREA' +
    'AER3mQAEd3cAAEMxAAEiEwATIioAEzIqALEzIgC7EzE' +
    'REREAHd3oAAaqgAAqIigAIiIigCIiIoAqIigABqqAAA' +
    'ALyxEQC8zN0AC8zNAAvMzAAAu7sAAKqqAABKqgAAREQ' +
    '3dywAN3csADbywAAy8sAALuwAACkpAAApUVAAEREQAA' +
    ''
)
    .match(/.{43}/g)
    .map((chr) => decodeChr(chr));
/* cspell:enable */

// console.log(CHR);

//parseInt(e, 36).toString(2).padStart(16, 0).match(/../g).map(b => parseInt(b, 2));
// const decodePlt = (Base36Chr) =>
//     parseInt(Base36Chr, 36)
//         .toString(2)
//         .padStart(16, 0)
//         .match(/../g)
//         .map((b) => parseInt(b, 2));

const PLT = [
    '0F3fbfFAA0002AE2ca0AF00f03F197ab78c886D', // mario
    '200613412000653540633666655320013244355',
].map((encoded) => [
    [0, 0, 0],
    ...decodePlt(encoded).map((hsv) => hsv2rgb(...hsv)),
]);
console.log(PLT);

// x, y, plt, chr: [chr, flipH, flipV, priority]
const SPR = [
    {
        x: 120,
        y: 128,
        plt: 0,
        chr: [
            [[0], [1], , [1, 1], [0, 1], , [6, , 1], [7, , 1]],
            [[2], [3], , [3, 1], [2, 1], , [4, , 1], [5, , 1]],
            [[4], [5], , [5, 1], [4, 1], , [2, , 1], [3, , 1]],
            [[6], [7], , [7, 1], [6, 1], , [0, , 1], [1, , 1]],
        ],
    },
    {
        x: 0,
        y: 0,
        plt: 1,
        chr: [
            [[0], [1], , [1, 1], [0, 1], , [6, , 1], [7, , 1]],
            [[2], [3], , [3, 1], [2, 1], , [4, , 1], [5, , 1]],
            [[4], [5], , [5, 1], [4, 1], , [2, , 1], [3, , 1]],
            [[6], [7], , [7, 1], [6, 1], , [0, , 1], [1, , 1]],
        ],
    },
];

// let bgColor = '12';
const WIDTH = 256; //256, 160
const HEIGHT = 224; //240, 224, 192, 120
const CANVAS = document.getElementById('s');
const canvasRenderingCtx = CANVAS.getContext('2d');
CANVAS.width = WIDTH;
CANVAS.height = HEIGHT;
canvasRenderingCtx.imageSmoothingEnabled = false;

const imageData = canvasRenderingCtx.createImageData(WIDTH, HEIGHT);
const data = imageData.data;

const FPS = 20;
const INTERVAL = 1000 / FPS;
// console.log('INTERVAL: ' + INTERVAL);
let lastTime = 0;

// let bgX = 0;
// let bgSwitch = 0;
// let bgXVelocity = 0;

const draw = (timestamp) => {
    // const draw = () => {
    if (timestamp - lastTime > INTERVAL) {
        lastTime = timestamp;

        for (let i = 0; i < WIDTH * HEIGHT * 4; i += 4) {
            data[i] = 255;
            data[i + 1] = 255;
            data[i + 2] = 255;
            data[i + 3] = 255;
        }

        SPR.forEach((spr) => {
            spr.chr.forEach((row, rowIndex) => {
                row.forEach((col, colIndex) => {
                    const [chrId, flipH, flipV] = col;
                    blitCharacter(
                        data,
                        WIDTH,
                        CHR[chrId],
                        PLT[spr.plt],
                        spr.x + colIndex * 8,
                        spr.y + rowIndex * 8,
                        flipH,
                        flipV,
                    );
                });
            });
        });

        canvasRenderingCtx.putImageData(imageData, 0, 0);
    }

    requestAnimationFrame(draw);
};
draw();

// const walkStart = () => {
//     bgXVelocity = 2;
// };

// const walkStop = () => {
//     bgXVelocity = 0;
// };

// document.onkeydown = (e) => {
//     // if (e.repeat || pc.energyVal < 1) return;
//     if (e.repeat) return;
//     // console.log(e.key)
//     let k = e.key;
//     // if (k == ' ') {
//     //     let target = pcAttack();
//     //     if (target) console.log(target);
//     // } //攻撃中は移動したくない
//     // if (k == 'ArrowLeft' || k == 'a') walk('x', -1);
//     // if (k == 'ArrowRight' || k == 'd') walk('x', 1);
//     // if (k == 'ArrowDown' || k == 's') walk('y', 1);
//     // if (k == 'ArrowUp' || k == 'w') walk('y', -1);
//     if (k == 'ArrowRight' || k == 'd') walkStart();
// };
// document.onkeyup = (e) => {
//     //     if (pc.energyVal < 1) return;
//     //     let k = e.key;
//     //     if (k == 'ArrowLeft' || k == 'a') stop('x');
//     //     if (k == 'ArrowRight' || k == 'd') stop('x');
//     //     if (k == 'ArrowDown' || k == 's') stop('y');
//     //     if (k == 'ArrowUp' || k == 'w') stop('y');
//     if (e.key == 'ArrowRight' || e.key == 'd') walkStop();
// };
