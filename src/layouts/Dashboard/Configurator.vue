<template>
  <v-navigation-drawer
      v-model="appStore.configuratorState"
      class="control-transition-configurator"
      location="right"
      width="300"
      temporary
      permanent
  >

    <v-card height="100%">
      <v-card-title class="d-flex">
        Personalización UI
        <v-spacer></v-spacer>
      </v-card-title>
      <v-card-subtitle>Personaliza tu Dashboard</v-card-subtitle>
      <v-card-text>
        <v-divider></v-divider>
        <v-list>
          <v-list-item class="pb-3">
            <h3>Temas disponibles</h3>
            <v-item-group class="pt-4">
              <v-item v-for="item in colorThemes" :key="item.key">
                <v-btn
                    class="ml-1 mr-4 mb-1"
                    height="30"
                    width="30"
                    :color="item.color"
                    icon
                    border
                    @click="changeTheme(item)"
                >
                  <v-icon size="small" color="yellow">
                    {{ item.name == "dark" ? "mdi-theme-light-dark" : "" }}
                  </v-icon>
                </v-btn>
              </v-item>
            </v-item-group>
          </v-list-item>
          <v-divider></v-divider>
          <v-list-item class="py-2">
            <h3>Atajos</h3>
            <v-list density="compact" slim nav>
              <v-list-item></v-list-item>
            </v-list>
          </v-list-item>
        </v-list>
      </v-card-text>
    </v-card>
  </v-navigation-drawer>
</template>

<script lang="ts" setup>
import {ref} from "vue";
import {storeApp} from "@/stores/app";
import {useTheme} from "vuetify";
import {ThemesConfig} from "@/plugins/themes.config";

const appStore = storeApp();

const colorThemes = ref([
  {
    key: 1,
    color: "white",
    name: "light",
  },
  {
    key: 4,
    color: "black",
    name: "dark",
  },
]);

const themesConfig = new ThemesConfig();
const theme = useTheme();

function changeTheme(item: any) {
  themesConfig.getTheme(item.name);
  theme.global.name.value = item.name;
  localStorage.setItem("theme", theme.global.name.value);
}
</script>

<style scoped>
.control-transition-configurator {
  transition: transform 0.3s ease !important;
}

</style>