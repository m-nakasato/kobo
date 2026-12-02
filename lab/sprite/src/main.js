import {
    Synthesizer,
    Wave,
    presetWaveStrategy,
    noiseWaveStrategy,
    // lfo,
} from '@m-nakasato/kobo-audio/synthesizer';

import { parse, loop, stop } from '@m-nakasato/kobo-audio/sequencer';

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

const readChr = (Base64String) => {
    const TBL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    let word;
    return [...Base64String].flatMap((chr) => [
        ((word = TBL.indexOf(chr)) >> 4) & 3,
        (word >> 2) & 3,
        word & 3,
    ]);
};

const CHR = (
    '//X/Vf1V/VX+oPgg+CjoKA' + // 0: mario head lt
    'V/9T/0P/VV+A/6APAAMIAw' + // 1: mario head rt
    '6ADqAP6A/4D/mv6a+prqmg' + // 2: mario head lb
    'qq8qrwA/C/+m/6a/pq+mqw' + // 3: mario head rb
    '6lqqWqpVqkUAVQBVwFXBVQ' + // 4: mario body l
    '9VXVV9Vf1V/6r/qvqq+qrw' + // 5: mario body r
    'VVZVVlVWqqpWVVZVVlWqqg' + // 6: block
    'QAAVVRVVFVUVVRVVFVUVVQ' + // 7: gnd lt
    'JAFhVmFWYVZiVmapYAJhVg' + // 8: gnd rt
    'FVUVVaVVClUQqhUCFVZqqQ' + // 9: gnd lb
    'YVZhVoVWhVYVVhVWFVoqqQ' + // 10: gnd rb
    ''
)
    .match(/.{22}/g)
    .map((chr) => readChr(chr));
// console.log(CHR);

//parseInt(e, 36).toString(2).padStart(16, 0).match(/../g).map(b => parseInt(b, 2));
// const readPlt = (Base36Chr) =>
//     parseInt(Base36Chr, 36)
//         .toString(2)
//         .padStart(16, 0)
//         .match(/../g)
//         .map((b) => parseInt(b, 2));

// const PLT = [
//     '271618', // mario
//     // '273019', // luigi
//     '273019', // luigi
//     '27170d', // block
//     // ].map((p) => p.match(/.{2}/g));
// ].map((p) => p.match(/.{3}/g).map((c) => parseInt(c, 36)));

// [0:chrId, 1:pltId, 2:x, 3:y, 4:flipH, 5:flipV, 6:priority]
const SPR = [
    [0, 1, 120, 128, 0, 0, 0],
    [1, 1, 128, 128, 0, 0, 0],
    [2, 1, 120, 136, 0, 0, 0],
    [3, 1, 128, 136, 0, 0, 0],
    [4, 1, 120, 144, 0, 0, 0],
    [4, 1, 128, 144, 1, 0, 0],
    [5, 1, 120, 152, 0, 0, 0],
    [5, 1, 128, 152, 1, 0, 0],
];

// const SCALE = 3;
// const SCALE = 1;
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

// let bgX = 0;
// let bgSwitch = 0;
// let bgXVelocity = 0;
// let lastTime = 0;

// const draw = (timestamp) => {
const draw = () => {
    // if (timestamp - lastTime > 32) {
    // lastTime = timestamp;

    for (let row = 0; row < HEIGHT; row++) {
        // [0:chrId, 1:pltId, 2:x, 3:y, 4:flipH, 5:flipV, 6:priority]
        const spr = SPR.filter((s) => s[3] <= row && s[3] + 7 >= row);
        if (spr.length < 8) spr.length = 8;
        // console.log(r, spr);
        for (let col = 0; col < WIDTH; col++) {
            spr.reverse()
                .filter((s) => s[2] <= col && s[2] + 7 >= col)
                .forEach((s) => {
                    let r = 0,
                        g = 0,
                        b = 0;
                    const cid = col - s[2];
                    const rid = row - s[3];
                    const index = (row * WIDTH + col) * 4;
                    const pixel = CHR[s[0]][rid * 8 + cid];
                    if (pixel == 1) {
                        r = 219;
                        g = 43;
                    } else if (pixel == 2) {
                        r = 139;
                        g = 115;
                    } else if (pixel == 0) {
                        r = 243;
                        g = 191;
                        b = 63;
                    }
                    data[index] = r;
                    data[index + 1] = g;
                    data[index + 2] = b;
                    data[index + 3] = 255;
                });
        }
    }

    canvasRenderingCtx.putImageData(imageData, 0, 0);
    // }

    // requestAnimationFrame(draw);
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
