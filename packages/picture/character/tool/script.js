import { blitCharacter, hsv2rgb, readChr, readPlt, writeChr } from '../src/index.mjs';

const COLOR_DEPTH = 16;

function dec2hex(dec) {
    return dec.toString(16).toUpperCase().padStart(2, '0');
}

function getBgColor(value) {
    const rgb = hsv2rgb(
        parseInt(value[0], 16),
        parseInt(value[1], 16),
        parseInt(value[2], 16),
        COLOR_DEPTH,
    );
    return '#' + dec2hex(rgb[0]) + dec2hex(rgb[1]) + dec2hex(rgb[2]);
}

function getColor(value) {
    return value[2] < Math.round(COLOR_DEPTH / 2) ? 'white' : 'black';
}

const colorSliders = document.querySelectorAll('#colors > div:first-child input');

function getColorSliderHsv() {
    return Array.from(colorSliders, ({ value }) => Number(value).toString(16).toUpperCase()).join(
        '',
    );
}

function updateColorSliderDisplay() {
    const hsv = Array.from(colorSliders, ({ value }) => Number(value));
    colorSliders.forEach((colorSlider, i) => {
        colorSlider.nextElementSibling.innerText = hsv[i].toString(16).toUpperCase();
    });
    colorSliders[0].parentElement.parentElement.style.background =
        'rgb(' + hsv2rgb(...hsv, COLOR_DEPTH).join(',') + ')';
}

function setColorSliders(hsv) {
    colorSliders.forEach((colorSlider, i) => {
        colorSlider.value = parseInt(hsv[i], 16);
    });
    updateColorSliderDisplay();
}

function dispatchPaletteColorChange(hsv) {
    document
        .querySelector('#editor .palette')
        .dispatchEvent(new CustomEvent('paletteColorChange', { detail: { hsv: hsv.toUpperCase() } }));
}

colorSliders.forEach((colorSlider) => {
    colorSlider.oninput = () => {
        updateColorSliderDisplay();
        dispatchPaletteColorChange(getColorSliderHsv());
    };
});

const subRenderer = (td, value) => {
    if (value === null) {
        td.style.backgroundColor = '';
    } else {
        td.style.backgroundColor = getBgColor(value);
        td.style.color = getColor(value);
    }
};

Handsontable.renderers.registerRenderer('colors', (hotInstance, td, row, column, prop, value) => {
    subRenderer(td, value);
});

const colorList = Array.from({ length: COLOR_DEPTH }, (_, h) =>
    Array.from({ length: COLOR_DEPTH }, (_, s) =>
        Array.from({ length: COLOR_DEPTH }, (_, v) =>
            [h.toString(16), s.toString(16), v.toString(16)].join(''),
        ),
    ),
);
colorList.forEach((tbl, i) => {
    const div = document.createElement('div');
    div.id = 'tbl' + i;
    document.querySelector('#colors > div:last-child').appendChild(div);
    // eslint-disable-next-line no-new
    new Handsontable(div, {
        data: tbl,
        colWidths: 6,
        editor: false,
        fillHandle: false,
        beforePaste: () => false,
        afterOnCellMouseDown(event, coords) {
            const hsv = this.getDataAtCell(coords.row, coords.col);
            this.deselectCell();
            setColorSliders(hsv);
            dispatchPaletteColorChange(hsv);
        },
        renderer: 'colors',
        licenseKey: 'non-commercial-and-evaluation',
    });
});

Handsontable.renderers.registerRenderer('palette', (hotInstance, td, row, column, prop, value) => {
    td.innerText = value ?? '';
    subRenderer(td, value);
});

const palette = new Handsontable(document.querySelector('#editor .palette'), {
    colHeaders: Array(16)
        .fill(undefined)
        .map((_, i) => i.toString(16).toUpperCase()),
    rowHeaders: Array(8)
        .fill(undefined)
        .map((_, i) => 'p' + i),
    minCols: 16,
    maxCols: 16,
    minRows: 8,
    maxRows: 8,
    outsideClickDeselects: false,
    selectionMode: 'single',
    cells(row, col) {
        if (col === 0) return { readOnly: true };
    },
    editor: false,
    fillHandle: false,
    afterInit() {
        document.querySelector('#editor .palette').addEventListener('paletteColorChange', (e) => {
            const selection = this.getSelected();
            if (selection && selection.length > 0) {
                const [activeRow, activeCol] = selection[0];
                const hsvStr = e.detail.hsv;
                if (activeCol !== 0 && this.getDataAtCell(activeRow, activeCol) != hsvStr) {
                    this.setDataAtCell(activeRow, activeCol, hsvStr);
                }
            }
        });
        this.selectCell(0, 1);
    },
    afterSelectionEnd(row, col) {
        let hsv = this.getDataAtCell(row, col);
        if (hsv !== null) setColorSliders(hsv);
    },
    // An "afterChange" hook is added after the "bmp" and "renderViewer" definitions.
    renderer: 'palette',
    licenseKey: 'non-commercial-and-evaluation',
});

const hexValidator = (value, callback) => callback(/^[0-9A-F]$/.test(value));
// const octValidator = (value, callback) => callback(/^[0-7]$/.test(value));

Handsontable.renderers.registerRenderer('bmp', (hotInstance, td, row, column, prop, value) => {
    if (value === null || document.querySelector('#editor .bmp select option') === null) return;
    td.innerText = value;
    if (value == 0) {
        td.classList.add('transparent');
        td.style.color = 'black';
        return;
    }
    const paletteId = document.querySelector('#editor .bmp select');
    const paletteTbl = palette.getData();
    const colorIndex = Number.parseInt(value, 16);
    const color = paletteTbl[paletteId.value][colorIndex];
    if (color === null) return;
    subRenderer(td, color);
});

const bmp = new Handsontable(document.querySelector('#editor .bmp'), {
    // data: Array(8)
    //     .fill(undefined)
    //     .map(() => ['0', '0', '0', '0', '0', '0', '0', '0']),
    colWidths: 30,
    minRowHeights: 30,
    columns: Array(8).fill({ validator: hexValidator, allowInvalid: false }),
    autoWrapRow: true,
    autoWrapCol: true,
    afterInit() {
        this.selectCell(0, 0);
    },
    beforeChange: (changes) => {
        changes.forEach((change) => {
            change[3] = change[3]?.replace(/[a-f]/g, (match) => match.toUpperCase());
        });
    },
    // The "afterChange" hook is added after the "bmp" and "renderViewer" definitions.
    outsideClickDeselects: false,
    renderer: 'bmp',
    licenseKey: 'non-commercial-and-evaluation',
});

const bmpSelect = document.createElement('select');
Array.from({ length: 8 }, (_, i) => {
    const option = document.createElement('option');
    option.value = i;
    option.innerText = 'p' + i;
    bmpSelect.appendChild(option);
});
document.querySelector('#editor .bmp').appendChild(bmpSelect);

const canvasCtx = [];
const canvasCtxTmp = [];
const imageData = [];

function loadCharacterToBmp(index) {
    const src = document.querySelector('#source .chr textarea').value.split(/\r\n|\n/);
    const pixels = readChr(src[index]);
    const data = Array.from({ length: 8 }, (_, row) =>
        pixels.slice(row * 8, (row + 1) * 8).map((value) => value.toString(16).toUpperCase()),
    );
    bmp.loadData(data);
}

function initView(rows, cols) {
    const view = document.getElementById('viewer');
    view.replaceChildren();
    canvasCtx.length = 0;
    canvasCtxTmp.length = 0;
    imageData.length = 0;

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const canvas = document.createElement('canvas');
            canvas.id = 'view' + i + j;
            // canvas.width = 80;
            // canvas.height = 80;
            canvas.width = 40;
            canvas.height = 40;
            canvas.onclick = (e) => {
                view.querySelectorAll('canvas').forEach((canvas) =>
                    canvas.classList.remove('current'),
                );
                e.currentTarget.classList.add('current');
                loadCharacterToBmp(i * cols + j);
            };
            view.appendChild(canvas);
            canvasCtx.push(canvas.getContext('2d'));
            canvasCtx[canvasCtx.length - 1].imageSmoothingEnabled = false;
            imageData.push(canvasCtx[canvasCtx.length - 1].createImageData(8, 8));

            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = 8;
            tempCanvas.height = 8;
            canvasCtxTmp.push(tempCanvas.getContext('2d'));
        }
    }
    const firstCanvas = view.querySelector('canvas');
    if (firstCanvas) {
        firstCanvas.classList.add('current');
        loadCharacterToBmp(0);
    }
}

document.querySelector('#sampleImg').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const view = document.getElementById('viewer');
    view.classList.remove('transparent');
    const url = URL.createObjectURL(file);
    view.style.backgroundImage = `url(${url})`;
    const w = document.querySelector('#sampleSetting .w');
    const h = document.querySelector('#sampleSetting .h');
    view.style.backgroundSize = `${w.value}% ${h.value}%`;
    const x = document.querySelector('#sampleSetting .x');
    const y = document.querySelector('#sampleSetting .y');
    view.style.backgroundPosition = `${x.value}px ${y.value}px`;
};

document
    .querySelectorAll('#sampleSetting .w, #sampleSetting .h, #sampleSetting .x, #sampleSetting .y')
    .forEach((input) => {
        input.oninput = () => {
            const w = document.querySelector('#sampleSetting .w');
            const h = document.querySelector('#sampleSetting .h');
            const view = document.getElementById('viewer');
            view.style.backgroundSize = `${w.value}% ${h.value}%`;
            const x = document.querySelector('#sampleSetting .x');
            const y = document.querySelector('#sampleSetting .y');
            view.style.backgroundPosition = `${x.value}px ${y.value}px`;
        };
    });

document.querySelector('#sampleSetting .opacity').oninput = (e) => {
    document.querySelectorAll('#viewer canvas').forEach((c) => {
        c.style.opacity = e.target.value / 100;
    });
};

function renderViewer() {
    if (canvasCtx.length === 0) return;

    const src = document.querySelector('#source .chr textarea').value.split(/\r\n|\n/);
    const paletteId = Number(document.querySelector('#editor .bmp select').value);
    const paletteSource = document
        .querySelector('#source .palette textarea')
        .value.split(/\r\n|\n/)[paletteId]
        ?.trim();
    const rgbPalette = paletteSource
        ? [
              [0, 0, 0],
              ...readPlt(paletteSource).map((hsv) => hsv2rgb(...hsv, COLOR_DEPTH)),
          ]
        : null;

    src.forEach((line, i) => {
        const pixels = readChr(line);
        const image = imageData[i];
        image.data.fill(0);
        if (rgbPalette) blitCharacter(image.data, 8, pixels, rgbPalette, 0, 0);

        canvasCtxTmp[i].putImageData(image, 0, 0);
        canvasCtx[i].clearRect(0, 0, 40, 40);
        canvasCtx[i].drawImage(canvasCtxTmp[i].canvas, 0, 0, 8, 8, 0, 0, 40, 40);
    });
}

document.querySelector('#editor .bmp select').onchange = () => {
    bmp.render();
    renderViewer();
};

bmp.addHook('afterChange', (changes) => {
    if (changes) {
        const data = bmp.getData().flat();
        const src = document.querySelector('#source .chr textarea');
        const lines = src.value.split(/\r\n|\n/);
        const viewId = document.querySelector('#viewer canvas.current')?.id;
        const index = viewId ? Number(viewId.slice(-2, -1)) * 2 + Number(viewId.slice(-1)) : 0;
        lines[index] = writeChr(data);
        src.value = lines.join('\n');
        renderViewer();
    }
});

palette.addHook('afterChange', (changes, source) => {
    if (changes && source !== 'loadData') {
        document.querySelector('#source .palette textarea').value = palette
            .getData()
            .map((row) => row.join(''))
            .join('\n');
    }
    bmp.render();
    renderViewer();
});

document.querySelector('#source .palette textarea').onchange = (e) => {
    e.target.value = e.target.value.toUpperCase();
    const paletteTbl = e.target.value.split(/\r\n|\n/).map((line) => {
        const cells = line.match(/.{3}/g);
        if (cells !== null) {
            cells.unshift(null);
            return cells;
        }
    });
    palette.loadData(paletteTbl);
};
document
    .querySelector('#source .palette textarea')
    .dispatchEvent(new Event('change', { bubbles: true }));

document.querySelector('#source .chr textarea').oninput = () => {
    initView(4, 2); // TODO: BMPの行数と列数を取得して反映する
    renderViewer();
};
document
    .querySelector('#source .chr textarea')
    .dispatchEvent(new Event('input', { bubbles: true }));
