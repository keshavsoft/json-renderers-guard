import guardSpec from "./spec/index.js";

import guardMount from "./mount/index.js";

const guardFunc = (config) => {
    const localConfig = config?.inConfig ?? config;

    if (!localConfig || typeof localConfig !== "object" || Array.isArray(localConfig)) {
        throw new TypeError("Config must be an object");
    }

    guardSpec(localConfig);
    guardMount(localConfig);

    return true;
};

export default guardFunc;