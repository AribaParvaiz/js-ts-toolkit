// Interfaces for Type Safety
interface DataItem {
    id: number | string;
    [key: string]: any;
}

// 1. Deep Clone with Generics
const deepCloneTS = <T>(obj: T): T => {
    return JSON.parse(JSON.stringify(obj));
};

// 2. Debounce with proper types
const debounceTS = <T extends (...args: any[]) => any>(func: T, delay: number) => {
    let timeoutId: ReturnType<typeof setTimeout>;
    return (...args: Parameters<T>): void => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

// 3. Fetch Wrapper with Generic Response Type
const fetchWrapperTS = async <T>(url: string): Promise<T | null> => {
    try {
        const response = await fetch(url);
        if (!response.ok) return null;
        return await response.json();
    } catch (error) {
        return null;
    }
};

// 4. GroupBy with Interface and Generics
const groupByTS = <T extends DataItem>(array: T[], key: keyof T): Record<string, T[]> => {
    return array.reduce((result, item) => {
        const groupKey = String(item[key]);
        result[groupKey] = [...(result[groupKey] ?? []), item];
        return result;
    }, {} as Record<string, T[]>);
};