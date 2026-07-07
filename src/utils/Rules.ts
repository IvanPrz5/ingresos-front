export default class Rules {
  static required(value: any): boolean | string {
    if (value) return true;
    return "";
  }

  static number(value: string | null | undefined): boolean | string {
    if (value === null || value === undefined || value === "") {
      return true;
    }
    if (/^\d+(\.\d+)?$/.test(value)) {
      return true;
    }
    return "Solo números (o vacío)";
  }

  static email(value: string): boolean | string {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (emailRegex.test(value)) return true;
    return "Email inválido";
  }

  static rfc(value: string): boolean | string {
    const rfcRegex =
      /^[A-ZÑ&]{3,4}[0-9]{2}(0[1-9]|1[0-2])(0[1-9]|1[0-9]|2[0-9]|3[0-1])(?:[A-Z\d]{3})$/;
    if (rfcRegex.test(value)) return true;
    return "RFC inválido";
  }

  static curp(value: string): boolean | string {
    const curpRegex =
      /^[A-Z][AEIOUX][A-Z]{2}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])[HM][A-Z]{2}[B-DF-HJ-NP-TV-Z]{3}[0-9A-Z]\d$/;

    // const curpRegex =
    //   /^[A-Z][AEIOU][A-Z]{2}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])[HM][A-Z]{2}[B-DF-HJ-NP-TV-Z]{3}[0-9A-Z]\d$/;
    if (curpRegex.test(value)) return true;
    return "CURP inválida";
  }

  static rfcOrCurp(value: string): boolean | string {
    if (!value) return "Campo requerido";

    const val = value.toUpperCase().trim();

    // RFC: 12 o 13 caracteres — grupos nombrados para extraer fecha sin importar longitud de letras iniciales
    const rfcRegex =
      /^(?<letters>[A-ZÑ&]{3,4})(?<yy>\d{2})(?<mm>0[1-9]|1[0-2])(?<dd>0[1-9]|[12]\d|3[01])(?<homo>[A-Z\d]{3})$/;

    // CURP: exactamente 18 caracteres — patrón oficial del SAT con grupos nombrados
    const curpRegex =
      /^(?<l1>[A-Z])(?<v1>[AEIOU])(?<l2>[A-Z]{2})(?<yy>\d{2})(?<mm>0[1-9]|1[0-2])(?<dd>0[1-9]|[12]\d|3[01])(?<sex>[HM])(?<state>[A-Z]{2})(?<cons>[B-DF-HJ-NP-TV-Z]{3})(?<digit>[0-9A-Z])(?<ver>\d)$/;

    const validateDate = (yy: string, mm: string, dd: string): true | string => {
      const year = parseInt(yy, 10);
      const month = parseInt(mm, 10);
      const day = parseInt(dd, 10);
      const fullYear = year >= 30 ? 1900 + year : 2000 + year;
      const date = new Date(fullYear, month - 1, day);
      if (
        date.getFullYear() !== fullYear ||
        date.getMonth() + 1 !== month ||
        date.getDate() !== day
      ) {
        return "Fecha inválida";
      }
      return true;
    };

    // ---------- RFC ----------
    const rfcMatch = val.match(rfcRegex);
    if (rfcMatch?.groups) {
      const {yy, mm, dd} = rfcMatch.groups;
      const dateResult = validateDate(yy, mm, dd);
      if (dateResult !== true) return `${dateResult} en RFC`;
      return true;
    }

    // ---------- CURP ----------
    const curpMatch = val.match(curpRegex);
    if (curpMatch?.groups) {
      const {yy, mm, dd} = curpMatch.groups;
      const dateResult = validateDate(yy, mm, dd);
      if (dateResult !== true) return `${dateResult} en CURP`;
      return true;
    }

    return "RFC o CURP inválido";
  }
}
