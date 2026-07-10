
export function pad2(n) {
    return n < 10 ? '0' + n : '' + n
}

// Convierte una fecha a texto 'YYYY-MM-DD' -- la usamos como llave para logs
export function dateKey(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

// JS numera domingo = 0 .. sábado = 6. Nosotros preferimos lunes = 0 .. domingo = 6
// para que coincida con cómo mostramos la semana (L M M J V S D).
export function mondayIndex(date) {
    return (date.getDay() + 6) % 7
}

export function sameDay(a, b) {
    return dateKey(a) === dateKey(b)
}

export function addDays(date, amount) {
    const d = new Date (date)
    d.setDate(d.getDate() + amount)
    return d
}