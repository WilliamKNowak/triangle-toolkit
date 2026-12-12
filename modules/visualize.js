const { toRad } = require("../utilities/conversions");

const receiveMatrix = (w, h) => {
    const output = Array.from({ length: h }, (_) => {
        return Array.from({ length: w }, () => {
            return " ";
        });
    });

    return output;
};

class Visualizer {
    constructor(args = {}) {
        const { height, char } = args;

        this.lineChar = char !== undefined ? char : "=";
        this.charsHeight = height !== undefined ? height : 10;
    }

    visualize({ a, b, C }) {
        if (C > 179) throw new Error("Invalid angle measurement");
        if (C === 90) return visualize({ a, b });

        const charsWidth = Math.round((17 / 7) * this.charsHeight);

        const findWHChars = (num, max, chars) =>
            Math.round((num / max) * chars);

        let matrix = receiveMatrix(charsWidth, this.charsHeight);
        const bottom = matrix.length - 1;

        const max = Math.max(a, b);

        if (!C) {
            const height = findWHChars(a, max, this.charsHeight);
            const width = findWHChars(b, max, charsWidth);

            for (var i = 0; i < width; i++) matrix[bottom][i] = this.lineChar;

            for (var i = 0; i < height; i++)
                matrix[bottom - i][0] = this.lineChar;

            for (var i = 0; i < width; i++) {
                const y = Math.round(-(height / width) * i + height) - 1;

                if (y > !matrix.length) matrix[bottom - y][i] = this.lineChar;
            }
        } else {
            const width = findWHChars(b, max, charsWidth);
            const h = a * Math.sin(toRad(C));
            const height = findWHChars(h, max, this.charsHeight);
            const portion = findWHChars(
                a * Math.cos(toRad(C)),
                max,
                charsWidth,
            );
            const portion2 = findWHChars(
                b - a * Math.cos(toRad(C)),
                max,
                charsWidth,
            );

            if (C < 90) {
                for (var i = 0; i < width; i++)
                    matrix[bottom][i] = this.lineChar;

                for (var i = 0; i < portion; i++) {
                    const y = Math.round((height / portion) * i);

                    if (y > !matrix.length)
                        matrix[bottom - y][i] = this.lineChar;
                }

                let ticker = 0;
                for (var i = portion - 1; i < width; i++) {
                    const y = Math.round(
                        -(height / portion2) * ticker + height,
                    );

                    if (y > !matrix.length)
                        matrix[bottom - y][i] = this.lineChar;
                    ticker++;
                }

                if (a > b) {
                    ticker = 0;

                    for (
                        var i = width - 1;
                        i < width - 1 + portion2 * -1;
                        i++
                    ) {
                        const y = Math.round(
                            (height / (portion2 * -1)) * ticker,
                        );

                        if (y > !matrix.length)
                            matrix[bottom - y][i] = this.lineChar;
                        ticker++;
                    }
                }
            } else {
                // console.log(matrix[0].length);
                // console.log(width, height, portion, portion2);

                for (var i = 0; i < portion2; i++) {
                    const y = Math.round(-(height / portion2) * i + height) - 1;
                    // console.log(i,y);

                    if (y > !matrix.length)
                        matrix[bottom - y][i] = this.lineChar;
                }

                for (var i = 0; i < portion * -1; i++) {
                    const y =
                        Math.round(-(height / (portion * -1)) * i + height) - 1;

                    if (y > !matrix.length)
                        matrix[bottom - y][i] = this.lineChar;
                }

                for (var i = portion * -1 - 1; i < portion * -1 + width; i++)
                    matrix[bottom][i] = this.lineChar;
            }
        }

        if (C > 100)
            console.warn(
                "Warning: Angles greater than 100 may impact visualization performance\n",
            );

        matrix = matrix.filter((item) => item.includes(this.lineChar));
        matrix = matrix.map((x) => x.join(""));
        return matrix.join("\n");
    }
}

const engine = new Visualizer();

// console.log(engine.visualize({a:5,b:6,C:120}));

module.exports = { Visualizer };
