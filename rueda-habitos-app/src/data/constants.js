// Paleta de colores disponible para categorías
export const PALETTE = [
  "#5EA8C7",
  "#E3B23C",
  "#A889D6",
  "#6FBF8B",
  "#DD6B6B",
  "#7C93A8",
  "#4FBFA8",
  "#E08F6B",
];

// Categorías con las que empieza la app la primera vez
export const DEFAULT_CATEGORIES = [
  { id: "salud", name: "Salud física", color: "#5EA8C7" },
  { id: "energia", name: "Bienestar / energía", color: "#E3B23C" },
  { id: "mente", name: "Crecimiento intelectual", color: "#A889D6" },
  { id: "espiritu", name: "Mente / espiritualidad", color: "#6FBF8B" },
  { id: "social", name: "Social / relaciones", color: "#DD6B6B" },
  { id: "trabajo", name: "Productividad / carrera ", color: "#7C93A8" },
];

// Hábitos de ejemplo con los que empieza la app
export const DEFAULT_HABITS = [
  {
    id: "h1",
    name: "Beber agua",
    categoriaId: "salud",
    time: "",
    freq: "daily",
  },
  {
    id: "h2",
    name: "Hacer ejercicio",
    categoriaId: "salud",
    time: "07:00",
    freq: "daily",
  },
  {
    id: "h3",
    name: "Tomar el sol 15 min",
    categoriaId: "energia",
    time: "12:00",
    freq: "daily",
  },
  {
    id: "h4",
    name: "Desayunar",
    categoriaId: "salud",
    time: "08:00",
    freq: "daily",
  },
  {
    id: "h5",
    name: "Leer un libro",
    categoriaId: "mente",
    time: "21:00",
    freq: "daily",
  },
  {
    id: "h6",
    name: "Leer un artículo de interés",
    categoriaId: "mente",
    time: "",
    freq: [0, 1, 2, 3, 4],
  },
];

export const DOW = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
export const DOW_FULL = [
  "lunes",
  "martes",
  "miércoles",
  "jueves",
  "viernes",
  "sábado",
  "domingo",
];
export const MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];