const filter = /^(?:[A-Ca-c]=\d*:){1,3}(?:[A-Ca-c]=\d*){1}$/;

module.exports = {
    argsHandler: (argv) => {
        let args = argv.slice(2, argv.length);
        const output = {};

        args.forEach((arg) => {
            const index = args.indexOf(arg);
            const argString = arg.replaceAll("-", "");

            if (arg === "-v")
                output[argString] = filter.test(args[index + 1])
                    ? args[index + 1]
                    : true;
            if (arg === "--help") output[argString] = true;
            if (arg === "--find")
                output[argString] = [args[index + 1], args[index + 2]];
            if (arg === "--debug" || arg === "-d") output["debug"] = true;
            if (arg === "--height" || arg === "-h")
                output["height"] =
                    /^\d*$/.test(args[index + 1]) === true
                        ? Number.parseInt(args[index + 1])
                        : undefined;
            if (arg === "--char" || arg === "-c")
                output["char"] =
                    /^\w$/.test(args[index + 1]) === true
                        ? args[index + 1]
                        : undefined;
        });

        return output;
    },
    separateVariables: (vString) => {
        const parts = vString.split(":");
        const output = {};

        if (!filter.test(vString)) throw new Error("Input error");

        parts.forEach((part) => {
            const separated = part.split("=");
            output[separated[0]] = separated[1];
        });

        if (Object.values(output).length < 2)
            throw new Error("Invalid string received");

        return output;
    },
};
