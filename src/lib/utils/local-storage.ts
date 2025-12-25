export class LocalStorage {
    write(key: string, value: any) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    read(key: string) {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    }
}