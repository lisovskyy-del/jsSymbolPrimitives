const apiResponse = {
    data: {
        user: {
            profile: {
                name: "Анна",
                contacts: {
                    email: "anna@example.com",
                },
            },
            settings: null,
        },
    },
    meta: {
        timestamp: 1234567890,
    },
};

function safeGet(obj, path, defaultValue) {
    const parts = path.split(".");
    let current = obj;

    for (let i = 0; i < parts.length; i++) {
        if (current == null) {
            return defaultValue;
        }

        current = current?.[parts[i]];
    }

    if (current == null) {
        return defaultValue;
    }

    return current;
}

function safeCall(obj, methodName, ...args) {
    if (typeof obj?.[methodName] === "function") {
        return obj[methodName](...args);
    }

    return undefined;
}

function deepCloneWithOptionalChaining(obj) {
    if (obj == null) {
        return obj;
    }

    if (Array.isArray(obj)) {
        const copiedArray = [];

        for (let i = 0; i < obj.length; i++) {
            copiedArray[i] = deepCloneWithOptionalChaining(obj[i]);
        }

        return copiedArray;
    }

    if (typeof obj === "object") {
        const copiedObject = {};

        for (const key in obj) {
            copiedObject[key] = deepCloneWithOptionalChaining(obj?.[key]);
        }

        return copiedObject;
    }

    return obj;
}

// ===== Тестування safeGet =====

console.log(safeGet(apiResponse, "data.user.profile.name", "Unknown"));
console.log(safeGet(apiResponse, "data.user.settings.theme", "light"));
console.log(safeGet(apiResponse, "data.user.address.city", "Kyiv"));

// ===== Тестування safeCall =====

const userWithMethod = {
    greet() {
        return "Привіт!";
    },
};

const userWithoutMethod = {};

console.log(safeCall(userWithMethod, "greet"));
console.log(safeCall(userWithoutMethod, "greet"));
console.log(safeCall(userWithMethod, "sayGoodbye"));

// ===== Тестування deepCloneWithOptionalChaining =====

const original = {
    a: 1,
    b: {
        c: 2,
        d: null,
    },
    e: [1, 2, { f: 3 }],
};

const cloned = deepCloneWithOptionalChaining(original);

cloned.b.c = 999;
cloned.e[2].f = 777;

console.log(original.b.c);
console.log(cloned.b.c);

console.log(original.e[2].f);
console.log(cloned.e[2].f);

console.log(original !== cloned);
console.log(original.e !== cloned.e);