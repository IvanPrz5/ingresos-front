<template>
  <v-app>
    <Drawer/>
    <Configurator/>
    <Header/>
    <Main></Main>
  </v-app>
</template>

<script lang="ts" setup>
import {onBeforeMount} from "vue";
import {useRouter} from "vue-router";
import {storeApp} from "@/stores/app";
import {useTheme} from "vuetify";
import {ThemesConfig} from "@/plugins/themes.config";
import Drawer from "./Drawer.vue";
import Header from "./Header.vue";
import Main from "./Main.vue";
import Configurator from "./Configurator.vue";

const appStore = storeApp();
const router = useRouter();
const themesConfig = new ThemesConfig();
const theme = useTheme();

onBeforeMount(() => {
  const token = localStorage.getItem("token");
  if (token == null) {
    router.push({path: "/login"});
  } else {
    const usuario = localStorage.getItem("usuario");
    if (usuario) {
      appStore.setUsuarioState(JSON.parse(usuario));
      if (appStore.usuario) {
        const temp = localStorage.getItem("theme")
        if (temp) {
          appStore.setThemeState(temp);
          themesConfig.getTheme(appStore.theme);
          theme.global.name.value = appStore.theme;
        }

        const autorizado = localStorage.getItem("Autorizado");
        appStore.setAutorizadoState(autorizado == "true" ? true : false);

        const entidad = localStorage.getItem("entidad");
        if (entidad) {
          appStore.setEntidadState(JSON.parse(entidad));
        }
      }
    }
  }
});
</script>