import { dateKey, mondayIndex, addDays } from "./dates";

// ¿Este hábito aplica el día 'date'?
export function isScheduled(habit, date) {
  if (habit.freq === "daily") return true;
  if (Array.isArray(habit.freq)) return habit.freq.includes(mondayIndex(date));
  return true;
}

// Lee el registro de un día específico dentro del objeto 'logs' completo.
// Si ese día no tiene nada guardado todavía, regresa una forma vacía por defecto.
export function getDayData(logs, date) {
  const key = dateKey(date);
  return logs[key] || { note: "", entries: {} };
}

// Cuenta cuántos días seguidos (hacia atrás desde 'today') se ha cumplido un hábito.
export function computeStreak(habit, logs, today = new Date()) {
  let count = 0;
  let cursor = new Date(today);
  cursor.setHours(0, 0, 0, 0);

  // Si hoy toca el hábito pero aún no lo marcas, no rompemos la racha por eso:
  // simplemente empezamos a contar desde ayer.
  if (isScheduled(habit, cursor)) {
    const day = getDayData(logs, cursor);
    const done = day.entries[habit.id]?.done;
    if (!done) cursor = addDays(cursor, -1);
  } else {
    cursor = addDays(cursor, -1);
  }

  for (let i = 0; i < 90; i++) {
    if (isScheduled(habit, cursor)) {
      const day = getDayData(logs, cursor);
      const done = day.entries[habit.id]?.done;
      if (done) count++;
      else break;
    }
    cursor = addDays(cursor, -1);
  }
  return count;
}

// Devuelve el array de fechas que corresponden al periodo pedido,
// usado por el gráfico de rueda ('day' | 'week' | 'month').
export function getDaysForPeriod(period, today = new Date()) {
  const days = [];
  if (period === "day") {
    days.push(new Date(today));
  } else if (period === "week") {
    const startIdx = mondayIndex(today);
    for (let i = 0; i <= startIdx; i++) {
      days.push(addDays(today, -(startIdx - i)));
    }
  } else {
    const first = new Date(today.getFullYear(), today.getMonth(), 1);
    for (let d = new Date(first); d <= today; d = addDays(d, 1)) {
      days.push(new Date(d));
    }
  }
  return days;
}

// Para cada categoría, calcula cuántos hábitos programados hubo en el periodo
// y cuántos se completaron — es la base del gráfico de rueda.
export function computeCategoryStats(
  categories,
  habits,
  logs,
  period,
  today = new Date(),
) {
  const days = getDaysForPeriod(period, today);
  const stats = {};
  categories.forEach((c) => {
    stats[c.id] = { scheduled: 0, done: 0 };
  });

  for (const day of days) {
    const dayData = getDayData(logs, day);
    for (const habit of habits) {
      if (!isScheduled(habit, day)) continue;
      if (!stats[habit.categoryId]) continue;
      stats[habit.categoryId].scheduled++;
      if (dayData.entries[habit.id]?.done) stats[habit.categoryId].done++;
    }
  }
  return stats;
}