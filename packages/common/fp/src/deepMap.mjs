export const deepMap = (depth, fn) => {
    const arrMap = (f) => (arr) => arr.map(f);
    let composedFn = fn;
    for (let i = 0; i < depth; i++) {
        composedFn = arrMap(composedFn);
    }
    return composedFn;
};

// const arrMap = f => arr => arr.map(f);
// export const deepMap = (depth, fn) =>
// Array.from({ length: depth }).reduce(acc => arrMap(acc), fn);

// export const deepMap = (depth, fn) => [...Array(depth)].reduce(acc => arr => arr.map(acc), fn);
