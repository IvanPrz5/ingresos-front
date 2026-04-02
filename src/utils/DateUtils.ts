export class DateUtils {
    static customFormatter = (date: Date | string | null): string => {
        if (!date) return "";

        const fecha = typeof date === "string" ? new Date(date) : date;

        if (isNaN(fecha.getTime())) return "";

        const day = fecha.getDate().toString().padStart(2, "0");
        const month = (fecha.getMonth() + 1).toString().padStart(2, "0");
        const year = fecha.getFullYear();

        return `${day}/${month}/${year}`;
    };

    // 04-040-05
    static parseDateLocal(isoDate: string): Date {
        const [year, month, day] = isoDate.split("-").map(Number);
        return new Date(year, month - 1, day); // Construcción local, sin UTC
    }

    static formatDateTimeAmPm = (date: Date | string | null): string => {
        if (!date) return "";

        const fecha = typeof date === "string" ? new Date(date) : date;
        if (isNaN(fecha.getTime())) return "";

        const day = fecha.getDate().toString().padStart(2, "0");
        const month = (fecha.getMonth() + 1).toString().padStart(2, "0");
        const year = fecha.getFullYear();

        let hours = fecha.getHours();
        const minutes = fecha.getMinutes().toString().padStart(2, "0");
        const ampm = hours >= 12 ? "PM" : "AM";
        hours = hours % 12;
        if (hours === 0) hours = 12;

        return `${day}-${month}-${year} ${hours}:${minutes} ${ampm}`;
    };

    static calcularDias = (fechaInicial: Date, fechaFinal: Date) => {
        if (fechaInicial && fechaFinal) {
            const fechaInicio = new Date(fechaInicial);
            const fechaFin = new Date(fechaFinal);

            // Calcular la diferencia en milisegundos
            const diferenciaMs = fechaFin.getTime() - fechaInicio.getTime();

            // Convertir la diferencia de milisegundos a días
            return Math.floor(diferenciaMs / (1000 * 3600 * 24) + 1);
        } else {
            return 0;
        }
    };

    static meses = [
        {numero: 1, nombre: "Enero"},
        {numero: 2, nombre: "Febrero"},
        {numero: 3, nombre: "Marzo"},
        {numero: 4, nombre: "Abril"},
        {numero: 5, nombre: "Mayo"},
        {numero: 6, nombre: "Junio"},
        {numero: 7, nombre: "Julio"},
        {numero: 8, nombre: "Agosto"},
        {numero: 9, nombre: "Septiembre"},
        {numero: 10, nombre: "Octubre"},
        {numero: 11, nombre: "Noviembre"},
        {numero: 12, nombre: "Diciembre"},
    ];

    static estados = [
        {clave: "AGU", code: "AS"},
        {clave: "BCN", code: "BC"},
        {clave: "BCS", code: "BS"},
        {clave: "CAM", code: "CC"},
        {clave: "CHP", code: "CS"},
        {clave: "CHH", code: "CH"},
        {clave: "COA", code: "CL"},
        {clave: "COL", code: "CM"},
        {clave: "CMX", code: "DF"},
        {clave: "DUR", code: "DG"},
        {clave: "GUA", code: "GT"},
        {clave: "GRO", code: "GR"},
        {clave: "HID", code: "HG"},
        {clave: "JAL", code: "JC"},
        {clave: "MEX", code: "MC"},
        {clave: "MIC", code: "MN"},
        {clave: "MOR", code: "MS"},
        {clave: "NAY", code: "NT"},
        {clave: "NLE", code: "NL"},
        {clave: "OAX", code: "OC"},
        {clave: "PUE", code: "PL"},
        {clave: "QUE", code: "QT"},
        {clave: "ROO", code: "QR"},
        {clave: "SLP", code: "SP"},
        {clave: "SIN", code: "SL"},
        {clave: "SON", code: "SR"},
        {clave: "TAB", code: "TC"},
        {clave: "TAM", code: "TS"},
        {clave: "TLA", code: "TL"},
        {clave: "VER", code: "VZ"},
        {clave: "YUC", code: "YN"},
        {clave: "ZAC", code: "ZS"},
    ];

    static encuentraMes(numMes: number) {
        return this.meses.find((mes) => mes.numero === numMes) || null;
    }

    static encuentraEstadoCode = (clave: string) => {
        return this.estados.find((estado) => estado.clave === clave) || null;
    };

    static getPeriodoDelDia(fecha: Date = new Date()) {
        const hora = fecha.getHours();

        if (hora >= 6 && hora < 12) {
            return 'Buenos días';
        } else if (hora >= 12 && hora < 19) {
            return 'Buenas tardes';
        } else {
            return 'Buenas noches';
        }
    }
}