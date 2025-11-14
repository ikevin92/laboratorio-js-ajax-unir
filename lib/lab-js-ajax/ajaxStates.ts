export function mapReadyState(readyState: number): string {
  switch (readyState) {
    case 0:
      return "0 - No iniciada";
    case 1:
      return "1 - Cargando (open)";
    case 2:
      return "2 - Cabeceras recibidas";
    case 3:
      return "3 - Descargando (cargando cuerpo)";
    case 4:
      return "4 - Completada";
    default:
      return `${readyState} - Estado desconocido`;
  }
}
