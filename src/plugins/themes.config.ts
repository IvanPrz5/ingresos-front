import type {ThemeDefinition} from "vuetify";

export class ThemesConfig {
    themes: Record<string, ThemeDefinition> = {
        light: {
            dark: false,
            colors: {
                background: "#eff6ff",
                surface: "#ffffff",
                primary: "#2563eb",
                secondary: "#7c3aed",
                error: "#D32F2F",
                info: "#0ea5e9",
                success: "#33d556",
                warning: "#FBC02D",
            },
        }
    };

    getTheme(name: string): ThemeDefinition {
        return this.themes[name] ?? "light";
    }
}