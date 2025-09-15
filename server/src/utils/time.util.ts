function timeFromString(str: string) {
    const [hours, minutes] = str.split(':').map(Number);
    return new Date(1970, 0, 1, hours, minutes, 0);
}

export { timeFromString }