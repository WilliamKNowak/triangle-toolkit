const { pyth, lCos, lSin } = require("./laws");
const { separateVariables } = require("../utilities/handleArgs");

const find = (parsed, missing) => {
    const { a, b, c, A, B, C } = parsed;

    // lCos sides
    if (a && b && C && missing == "c") return lCos(a, b, C);
    if (a && c && B && missing == "b") return lCos(a, c, B);
    if (b && c && A && missing == "a") return lCos(a, c, B);

    // lSin angles
    if (a && b && A && missing == "B") return lSin({ a: a, b: b, A: A });
    if (a && b && B && missing == "A") return lSin({ a: a, b: b, B: B });
    if (a && c && A && missing == "C") return lSin({ a: a, b: c, A: A });
    if (a && c && C && missing == "A") return lSin({ a: a, b: c, B: C });
    if (b && c && B && missing == "C") return lSin({ a: b, b: c, A: B });
    if (b && c && C && missing == "B") return lSin({ a: b, b: c, B: C });

    // lSin sides
    if (A && B && a && missing == "b") return lSin({ A: A, B: B, a: a });
    if (A && B && b && missing == "a") return lSin({ A: A, B: B, b: b });
    if (A && C && a && missing == "c") return lSin({ A: A, B: C, a: a });
    if (A && C && c && missing == "a") return lSin({ A: A, B: C, b: c });
    if (B && C && b && missing == "c") return lSin({ A: B, B: C, a: b });
    if (B && C && c && missing == "b") return lSin({ A: B, B: C, b: c });

    // Pythagorean theorem
    if (a && b && missing === "c") return pyth(a, b);
    if (a && c && missing === "b") return pyth(a, c);
    if (b && c && missing === "a") return pyth(b, c);

    throw new Error("Input error");
};

const handleFind = (params) => {
    const findFilter = /^[A-Ca-c]$/;

    if (!findFilter.test(params[1])) throw new Error("Input error");

    return {
        parsed: separateVariables(params[0]),
        missing: params[1],
    };
};

module.exports = {
    find,
    handleFind,
};
