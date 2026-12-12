const { readFileSync } = require("node:fs");
const { join } = require("path");

module.exports = {
    displayHelp: () => {
        const message = readFileSync(join(__dirname, "..", "assets", "help"));
        console.log(message.toString());
    },
};
