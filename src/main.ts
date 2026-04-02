/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Plugins
import {registerPlugins} from "./plugins";

// Styles
import "./styles/settings.scss";

// Components
import App from "./App.vue";

// Composables
import {createApp} from "vue";

//Interceptor
import {HttpInterceptor} from "./utils/Interceptor";
import {useFeedbackStore} from "./stores/feedback";

const app = createApp(App);
registerPlugins(app);

HttpInterceptor.getInstance().setupInterceptors(useFeedbackStore());

app.mount("#app");