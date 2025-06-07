
export function saveToStorage(key,data) {
    try {
    localStorage.setItem(key, JSON.stringify(data));
    }
    catch(error) {
        console.error("error saving data to local storage", error);
    }
}

export function loadFromStorage(key) {
    try {
        const jsonData = localStorage.getItem(key);
        return jsonData ? JSON.parse(jsonData) : [];
    } catch (error) {
        console.error ("error reading data out of local storage", error)
        return [];
    }
}

export function loadIdFromStorage(key) {

    try {
        return localStorage.getItem(key);
    } catch (error) {
        console.error ("error reading data out of local storage", error)
        return [];
    }
}

export function removeItemFromStorage(key) {
    try {
        localStorage.removeItem(key);
    } catch(error) {
        console.error("error removing data from local storage", error)
    }
}