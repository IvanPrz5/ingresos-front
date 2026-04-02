export default class Rules {
    static required(value: any): boolean | string {
        if (value) return true;
        return "Requerido";
    }

    static maxLength(
        value: string | number | undefined,
        digitosMax: number
    ): boolean | string {
        if (value === undefined || value === null) {
            return "Valor no puede ser nulo o indefinido";
        }

        const strValue = value.toString().trim();
        if (strValue.length <= digitosMax) return true;
        return `Máximo de ${digitosMax} caracteres`;
    }

    static minLength(
        value: string | number | undefined,
        digitosMin: number
    ): boolean | string {
        if (value === undefined || value === null) {
            return "Valor no puede ser nulo o indefinido";
        }

        const strValue = value.toString().trim();
        if (strValue.length >= digitosMin) return true;
        return `Mínimo de ${digitosMin} caracteres`;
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
            /^[A-Z][AEIOU][A-Z]{2}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])[HM][A-Z]{2}[B-DF-HJ-NP-TV-Z]{3}[0-9A-Z]\d$/;
        if (curpRegex.test(value)) return true;
        return "CURP inválida";
    }

    static toUpper(event: Event, periodos: { descripcion: string }): void {
        const target = event.target as HTMLTextAreaElement;
        if (target) {
            periodos.descripcion = target.value.toUpperCase();
        }
    }
}