const { argv } = require("node:process");
const { argsHandler, separateVariables } = require("./utilities/handleArgs");
const { displayHelp } = require("./utilities/showHelp");
const { handleFind, find } = require("./modules/find");
const { Visualizer } = require("./modules/visualize");
const { lSin } = require("./modules/laws");

const args = argsHandler(argv);

if (args.help || Object.keys(args).length === 0) {
    displayHelp();
    return;
}

let output, findData;
const debugData = {};
const engine = new Visualizer(args);

if (args.debug) debugData.args = args;

if (args.v && args.v != true) {
    const { a, b, c, A, B, C } = separateVariables(args.v);

    const orientations = [
        [a, b, C],
        [b, c, A],
        [a, c, B],
    ];

    const noangles = !A && !B && !C;

    for (const [s1, s2, angle] of orientations) {
        if (noangles && s1 && s2) {
            output = engine.visualize({ a: s1, b: s2 });
            if (args.debug) debugData.visualizeData = { a: s1, b: s2 };
            break;
        }

        if (s1 && s2 && angle) {
            output = engine.visualize({ a: s1, b: s2, C: angle });
            if (args.debug)
                debugData.visualizeData = { a: s1, b: s2, C: angle };
            break;
        }
    }

    if (output === undefined) {
        throw new Error(
            "Input error: Using -v, if angle is included, it must be opposite of provided side lengths\n    E.g.: a,b,C",
        );
    }
}

if (args.find) {
    try {
        const { parsed, missing } = handleFind(args.find);

        output = find(parsed, missing);
        findData = { parsed: parsed, missing: missing };
    } catch (e) {
        if (e.toString().includes("Error: Input error")) displayHelp();
        else console.log(e);
    }
}

if (args.v === true) {
    /* Disclaimer:
	The following logic is NOT my work. I had no idea how to determine which variables were missing/needed to be calculated.
	Everything else in the repo aside from this statement is authentic.

	If anybody can explain to me how code stuff like this in the future, please feel free to do so.
	Mapping variables is my weakness at the moment.

	I told my agent (Google Gemini) how to find the required angles using my existing modules; it was just
	figuring out from the list of given undefined variables which were relavent to the equation that was the 
	problem because there were so many.
    */

    // 1. Copy parsed values and inject `output` if a missing side was just solved
    // Convert all values in findData.parsed to actual numbers
    const vars = { ...findData.parsed };
    const isSideKey = ["a", "b", "c"].includes(findData.missing);

    if (isSideKey && vars[findData.missing] == null) {
        vars[findData.missing] = output;
    }

    // 2. Define the 3 cyclic orientations: [side1, side2, includedAngle]
    // Note: the angle opposite to sides (s1, s2) is the angle of the 3rd side!
    const orientations = [
        { s1: "a", s2: "b", incAngle: "C", oppToS1: "A", oppToS2: "B" },
        { s1: "b", s2: "c", incAngle: "A", oppToS1: "B", oppToS2: "C" },
        { s1: "c", s2: "a", incAngle: "B", oppToS1: "C", oppToS2: "A" },
    ];

    // Prefer an orientation where BOTH sides AND their included angle are already known!
    const match =
        orientations.find(
            ({ s1, s2, incAngle }) =>
                vars[s1] != null && vars[s2] != null && vars[incAngle] != null,
        ) ||
        orientations.find(({ s1, s2 }) => vars[s1] != null && vars[s2] != null);

    if (!match) return null; // Still fewer than 2 sides available

    const side1 = vars[match.s1];
    const side2 = vars[match.s2];
    let includedAngle = vars[match.incAngle];

    // 3. If the included angle isn't known, check if one of the non-included angles is
    // (e.g., we have a, b, and B -> solve for A via Law of Sines, then C = 180 - A - B)
    if (includedAngle == null) {
        if (vars[match.oppToS2] != null) {
            const knownAngle = vars[match.oppToS2];
            const otherAngle = lSin({ a: side2, b: side1, A: knownAngle }); // solves angle opposite side1
            includedAngle = 180 - knownAngle - otherAngle;
        } else if (vars[match.oppToS1] != null) {
            const knownAngle = vars[match.oppToS1];
            const otherAngle = lSin({ a: side1, b: side2, A: knownAngle }); // solves angle opposite side2
            includedAngle = 180 - knownAngle - otherAngle;
        }
    }

    if (args.debug)
        debugData.visualizeData = { side1, side2, includedAngle, vars };

    // 4. Call engine.visualize in canonical form
    if (includedAngle != null)
        output = engine.visualize({ a: side1, b: side2, C: includedAngle });
    else output = engine.visualize({ a: side1, b: side2 });

    /* End of generated logic */
}

if (args.debug) console.log(debugData);
if (output) console.log(output);
