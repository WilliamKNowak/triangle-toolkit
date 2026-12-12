const { toRad, toDeg } = require("../utilities/conversions");
const { checkMissing } = require("../utilities/checkMissing");

function lSin({ a, b, A, B }) {
    checkMissing([A, B, a, b], 1);

    let output;

    if (a === undefined || b === undefined) {
        const side =
            a === undefined
                ? (b * Math.sin(toRad(A))) / Math.sin(toRad(B))
                : (a * Math.sin(toRad(B))) / Math.sin(toRad(A));
        output = Number.parseFloat(side.toFixed(2));
        return output;
    }

    // if (a === undefined) output = (b * Math.sin(toRad(A))) / Math.sin(toRad(B));
    // if (b === undefined) output = (a * Math.sin(toRad(B))) / Math.sin(toRad(A));

    if (A || B) {
        const ratio =
            A === undefined
                ? Math.asin((a * Math.sin(toRad(B))) / b)
                : Math.asin((b * Math.sin(toRad(A))) / a);

        if (ratio > 1)
            throw new Error(
                `Triangle cannot exist with lengths ${a}, ${b}, and provided angle`,
            );

        output = Number.parseFloat(toDeg(ratio).toFixed(2));
    }

    if (output < 0 || output === NaN)
        throw new Error(`Triangle cannot exist with provided measurements`);

    return output;
}

function lCos(a, b, C) {
    checkMissing([a, b, C], 0);

    const output = Math.sqrt(a ** 2 + b ** 2 - 2 * a * b * Math.cos(toRad(C)));

    if (output < 0)
        throw new Error(
            `Triangle cannot exist with lengths ${a}, ${b}, and provided angle`,
        );

    return Number.parseFloat(output.toFixed(2));
}

function pyth(a, b) {
    checkMissing([a, b], 0);

    const output = Math.sqrt(a ** 2 + b ** 2);

    if (output === NaN)
        throw new Error(`Sides ${a} and ${b} don't make a valid triangle`);

    return Number.parseFloat(output.toFixed(2));
}

module.exports = { toDeg, toRad, lSin, lCos, pyth };
