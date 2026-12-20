export const tap = (message) => (data) => {
    console.log(`--- ${message} ---`);
    console.log(JSON.stringify(data, null, 2));
    return data;
};
