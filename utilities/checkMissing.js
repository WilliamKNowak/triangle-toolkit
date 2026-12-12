module.exports = {
    checkMissing: (values, limit) => {
        const missing = values.filter((x) => x === undefined || x < 0);
        if (missing.length !== limit)
            throw new Error("Values missing or entered improperly");
    },
};
