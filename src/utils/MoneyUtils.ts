export class MoneyUtils {
  static toFormatMxn(cantidad: string): string {
    try {
      const numero = parseFloat(cantidad);
      if (isNaN(numero)) throw new Error("Valor no numérico");

      return new Intl.NumberFormat("es-MX", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(numero);
    } catch (e: any) {
      return e.message;
    }
  }

  static formatTwoDecimals(value: number) {
    return Number(value.toFixed(2))
  }
}
