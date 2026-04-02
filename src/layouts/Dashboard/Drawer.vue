<template>
  <v-navigation-drawer
      v-if="
      ($route.path != '/home' && appStore.entidad != null) ||
      appStore.module?.nombre == 'Configuración'
      "
      v-model="appStore.drawerState"
      width="300"
      expand-on-hover
      permanent
      floating
      rail
  >
    <v-list>
      <v-list-item
          prepend-avatar="/entidad.png"
          :title="
          appStore.entidad != null
            ? appStore.entidad.razonSocial
            : 'Admin'
          "
          :subtitle="appStore.entidad != null ? appStore.entidad.rfc : '' "
      ></v-list-item>
    </v-list>
    <v-divider></v-divider>
    <v-list v-if="appStore.autorizadoState" density="compact" nav>
      <v-list-item prepend-icon="mdi-view-module" title="Módulos" to="/home">
      </v-list-item>
    </v-list>
    <v-divider v-if="appStore.autorizadoState"></v-divider>
    <v-list density="compact" nav>
      <div v-for="item in arrayMenu" :key="item.id">
        <menu-item :item="item"/>
      </div>
    </v-list>
  </v-navigation-drawer>
</template>

<script lang="ts" setup>
import {onBeforeMount, onMounted, ref} from "vue";
import {storeApp} from "@/stores/app";
import {MenusService} from "@/modules/Configuracion/services/MenusService";
import MenuItem from "@/layouts/Dashboard/DrawerItem.vue";

const menusService = new MenusService();

const appStore = storeApp();
const arrayMenu: any = ref([]);

onBeforeMount(() => {
  const module = localStorage.getItem("module");
  if (module) {
    appStore.setModuleState(JSON.parse(module));
    isAuthorizathed();
  }
});

onMounted(() => {
  findMenusByRolesAndIdModule();
});

function findMenusByRolesAndIdModule() {
  if (appStore.usuario && appStore.module) {
    menusService
        .findMenusByRolAndModule(appStore.usuario.id, appStore.module.id)
        .then((response) => {
          arrayMenu.value = response.data.data || [];
        });
  }
}

function isAuthorizathed() {
  const autorizado = localStorage.getItem("Autorizado");
  appStore.setAutorizadoState(autorizado == "true" ? true : false);
}
</script>