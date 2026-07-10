import { useState, useEffect } from "react";

//Hook reutilizable: se comporta exactamente como useState, pero además
// lee el valor inicial de localStorage y guarda ahí cada vez que cambia.
export function useLocalStorageState(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key)
            return saved ? JSON.parse(saved) : initialValue
        } catch (err) {
            console.error(`No se pudo leer "${key}" de localStorage`, err)
            return initialValue
        }
    })

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value))
        } catch (err) {
            console.error(`No se pudo guardar "${key}" en localStorage`, err)
        }
    }, {key, value}) 

    return [value, setValue]
}