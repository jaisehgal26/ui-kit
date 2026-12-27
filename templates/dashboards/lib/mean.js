export const mean = (list) => { const set = list.filter((n) => n !== null && !Number.isNaN(n)); return set.length ? set.reduce((a, b) => a + b, 0) / set.length : 0 }
