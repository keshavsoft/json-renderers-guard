import definitions from "declarative-definitions";

const ifDotFound = (inType) => {
    const localSplit = inType.split(".");
    const mainType = localSplit[0];
    const variant = localSplit[1];

    if ((mainType in definitions) === false) {
        throw new TypeError(`${mainType} : type not found in definitions`);
    };

    if ((variant in definitions?.[mainType]) === false) {
        throw new TypeError(`${variant} : variant not found in definitions.${mainType}`);
    };
};

const ifDoNotFound = (inType) => {
    if ((inType in definitions) === false) {
        throw new TypeError(`${inType} : type not found in definitions`);
    };
};

const validateType = (config) => {
    const localConfig = config?.inConfig ?? config;
    console.log("localConfig : ", localConfig);

    if (!localConfig || typeof localConfig !== "object") {
        throw new TypeError("Config must be an object");
    }

    const localType = localConfig.type;

    if (localType === undefined) {
        throw new Error('Missing compulsory key: "type"');
    }

    if (typeof localType !== "string") {
        throw new TypeError("type must be a string");
    };

    if (localType.includes(".")) {
        ifDotFound(localType);
    } else {
        ifDoNotFound(localType);
    };

    return true;
};

export default validateType;
