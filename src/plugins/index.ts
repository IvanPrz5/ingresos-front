/**
 * plugins/index.ts
 *
 * Automatically included in `./src/main.ts`
 */

// Plugins
import vuetify from "./vuetify";
import router from "../router";

// Types
import type {App} from "vue";
import pinia from "@/stores";
import Toast, {POSITION, type PluginOptions} from "vue-toastification";
import "vue-toastification/dist/index.css";

const options: PluginOptions = {
    timeout: 4000,
    position: POSITION.TOP_RIGHT,
    closeOnClick: true,
    pauseOnHover: true,
    hideProgressBar: true,
    containerClassName: "toast-custom",
    transition: "Vue-Toastification__bounce",
};

export function registerPlugins(app: App) {
    app.use(vuetify).use(pinia).use(router).use(Toast, options);
}