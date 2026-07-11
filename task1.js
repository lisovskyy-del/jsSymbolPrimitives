function createCacheKey(description) {
    return Symbol(description);
}

function getGlobalCacheKey(name) {
    return Symbol.for(name);
}

function attachMetadata(obj, key, value) {
    obj[key] = value;
    return obj;
}

function getMetadata(obj, key) {
    return obj[key];
}

function hasSymbolProperties(obj) {
    const symbolKeys = Object.getOwnPropertySymbols(obj);

    for (let i = 0; i < symbolKeys.length; i++) {
        return true;
    }

    return false;
}

// ===== Тестування =====

// createCacheKey
const key1 = createCacheKey("user");
const key2 = createCacheKey("user");
const key3 = createCacheKey("post");

console.log(key1 === key2); // false
console.log(key1 === key3); // false
console.log(typeof key1);   // symbol

// getGlobalCacheKey
const globalKey1 = getGlobalCacheKey("api_cache");
const globalKey2 = getGlobalCacheKey("api_cache");
const globalKey3 = getGlobalCacheKey("users_cache");

console.log(globalKey1 === globalKey2); // true
console.log(globalKey1 === globalKey3); // false

// attachMetadata
const user = {
    name: "Олег",
    age: 25
};

const lastAccessKey = createCacheKey("lastAccessed");
const roleKey = createCacheKey("role");

attachMetadata(user, lastAccessKey, Date.now());
attachMetadata(user, roleKey, "admin");

console.log(user[lastAccessKey]);
console.log(user[roleKey]);

// getMetadata
console.log(getMetadata(user, lastAccessKey));
console.log(getMetadata(user, roleKey));

const unknownKey = createCacheKey("unknown");
console.log(getMetadata(user, unknownKey)); // undefined

// hasSymbolProperties
console.log(hasSymbolProperties(user)); // true

const product = {
    title: "Phone",
    price: 15000
};

console.log(hasSymbolProperties(product)); // false

const productKey = createCacheKey("discount");
attachMetadata(product, productKey, 15);

console.log(hasSymbolProperties(product)); // true
console.log(getMetadata(product, productKey)); // 15