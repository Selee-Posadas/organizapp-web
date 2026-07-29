export const mapEnrollmentErrorToSpanish = (errorMessage: string): string => {

  const prereqRegex = /Subject '(.*?)' must be APPROVED/i;
  const prereqMatch = errorMessage.match(prereqRegex);
  if (prereqMatch && prereqMatch[1]) {
    return `Necesitas tener aprobada la materia "${prereqMatch[1]}" para poder inscribirte.`;
  }
  // 2. Patrón para materia ya inscrita o duplicada
  if (/already enrolled|duplicate/i.test(errorMessage)) {
    return "Ya te encuentras inscripto en esta materia.";
  }
  // 3. Patrón para errores de autenticación o sesión
  if (/unauthorized|token/i.test(errorMessage)) {
    return "Tu sesión ha expirado. Por favor, vuelve a iniciar sesión.";
  }
  // 4. Fallback amigable por defecto
  return "No se pudo realizar la inscripción. Verifica los requisitos e intenta nuevamente.";
};