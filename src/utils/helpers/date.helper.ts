/**
 * Normaliza cualquier formato de fecha proveniente de la API o inputs a un objeto {d, m, y}.
 * Utiliza métodos UTC si la fecha es un objeto Date o un string ISO, previniendo desplazamientos horarios locales (ej. UTC-3).
 *
 * @param dateVal El valor de fecha (string DD/MM/YYYY, ISO String o Date).
 * @returns Objeto { d: number, m: number, y: number } o null si no es válido.
 */
export const getParsedDate = (dateVal: string): { d: number; m: number; y: number } | null => {
  if (!dateVal) return null;

  // Si viene como string tipo DD/MM/YYYY (Ej: "11/8/2026")
  if (typeof dateVal === "string" && dateVal.includes("/")) {
    const parts = dateVal.split("/");
    if (parts.length === 3) {
      const [d, m, y] = parts;
      return { d: parseInt(d), m: parseInt(m) - 1, y: parseInt(y) };
    }
  }

  // Si es un ISO String tipo YYYY-MM-DD
  if (typeof dateVal === "string" && dateVal.match(/^\d{4}-\d{2}-\d{2}$/)) {
    const [y, m, d] = dateVal.split("-").map(Number);
    return { d, m: m - 1, y };
  }

  // Si es ISO string con tiempo, ej: "2026-08-12T00:00:00.000Z" o instancia de Date
  const d = new Date(dateVal);
  if (!isNaN(d.getTime())) {
    // Usamos UTC para evitar que el navegador reste horas y devuelva el día anterior
    return { d: d.getUTCDate(), m: d.getUTCMonth(), y: d.getUTCFullYear() };
  }

  return null;
};

/**
 * Retorna la fecha local actual en formato YYYY-MM-DD.
 */
export const getTodayDateString = (): string => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

/**
 * Convierte un input de tipo date ("YYYY-MM-DD") agregándole una hora neutral UTC (12:00:00.000Z)
 * para evitar el desfasaje de zona horaria al enviarlo al backend.
 *
 * @param dateString YYYY-MM-DD string
 */
export const formatDateToISO = (dateString: string | undefined): string | undefined => {
  if (!dateString) return undefined;
  return `${dateString}T12:00:00.000Z`;
};
