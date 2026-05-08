// 1. Deep Clone an object using Spread/Rest
const deepClone = (obj) => {
    if (typeof obj !== 'object' || obj === null) return obj;
    return Array.isArray(obj) 
        ? obj.map(item => deepClone(item)) 
        : Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, deepClone(v)]));
};

// 2. Debounce Function using Closures
const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(null, args);
        }, delay);
    };
};

// 3. Fetch Wrapper with Async/Await & Optional Chaining
const fetchWrapper = async (url) => {
    try {
        const response = await fetch(url);
        // Optional chaining and nullish coalescing
        const data = (await response?.json()) ?? null;
        if (!response.ok) throw new Error('Network error');
        return data;
    } catch (error) {
        console.error("Error:", error.message);
        return null;
    }
};

// 4. Array groupBy function
const groupBy = (array, key) => {
    return array.reduce((result, item) => {
        const group = item[key];
        result[group] = [...(result[group] ?? []), item];
        return result;
    }, {});
};

export { deepClone, debounce, fetchWrapper, groupBy };