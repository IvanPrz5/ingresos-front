<template>
  <v-app-bar density="compact" elevation="0" height="80">
    <!--    <v-app-bar-title v-if="appStore.entidad">-->
    <!--      {{ appStore.entidad.razonSocial}}-->
    <!--    </v-app-bar-title>-->
    <template v-slot:prepend>
      <v-app-bar-nav-icon
          @click.stop="changeDrawerState(!appStore.drawerState)"
          class="ml-3"
          color="primary"
          variant="tonal"
          height="40"
          width="40"
          rounded
      ></v-app-bar-nav-icon>
    </template>
    <template v-slot:append>
      <v-menu
          v-model="menu"
          :close-on-content-click="false"
          location="bottom"
      >
        <template v-slot:activator="{ props }">
          <v-chip
              v-bind="props"
              class="chip-control mr-3"
              prepend-avatar="/usuario.png"
              append-icon="mdi-cog"
              size="x-large"
              color="primary"
              @click.stop="!menu"
          >
          </v-chip>
        </template>
        <v-card class="mt-2" min-width="300">
          <v-list density="compact" nav>
            <v-list-item
                :title="DateUtils.getPeriodoDelDia() + ' ' + appStore.usuario?.nombre"
                :subtitle="appStore.usuario?.email"
            ></v-list-item>
            <v-text-field
                class="my-2"
                color="primary"
                prepend-inner-icon="mdi-magnify"
                density="compact"
                label="Buscar"
                variant="outlined"
                hide-details
                single-line
            ></v-text-field>
          </v-list>
          <v-divider></v-divider>
          <v-list density="compact" nav>
            <v-list-item
                prepend-icon="mdi-logout"
                title="Cerrar Sesión"
                @click="cerrarSesion()"
            ></v-list-item>
          </v-list>
        </v-card>
      </v-menu>
    </template>
  </v-app-bar>
</template>

<script lang="ts" setup>
import {ref} from "vue";
import {useFeedbackStore} from "@/stores/feedback";
import {storeApp} from "@/stores/app.ts";
import {DateUtils} from "@/utils/DateUtils.ts";

const appStore = storeApp();
const feedbackStore = useFeedbackStore();

const menu = ref(false);

const changeDrawerState = (state: boolean) => {
  appStore.setDrawerState(state);
}

function cerrarSesion() {
  localStorage.clear();
  redirectLogin();
}

function redirectLogin() {
  feedbackStore.showLoader();
  setTimeout(() => {
    window.location.href = "/login";
  }, 2000);
}
</script>

<style scoped>
.chip-control {
  cursor: pointer;
}
</style>