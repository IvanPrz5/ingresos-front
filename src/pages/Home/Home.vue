<template>
  <v-row no-gutters>
    <v-col
        v-for="item in modules"
        :key="item.id"
        class="py-2 px-2"
        cols="12"
        md="6"
        sm="12"
    >
      <v-card>
        <v-img
            gradient="to top right, rgba(100,115,201,.33), rgba(25,32,72,.7)"
            height="250"
            :src="item.image"
            cover
        ></v-img>
        <v-card-title>
          {{ item.nombre }}
        </v-card-title>
        <v-card-subtitle>
          {{ item.descripcion }}
        </v-card-subtitle>
        <v-divider class="mx-4 my-3"></v-divider>
        <v-card-actions>
          <v-btn
              color="primary"
              text="Seleccionar"
              block
              variant="tonal"
              @click="toPath(item)"
          >
          </v-btn
          >
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script lang="ts" setup>
import {onBeforeMount, ref} from "vue";
import {Modules} from "@/modules/Configuracion/classes/Modules";
import {storeApp} from "@/stores/app";
import {useFeedbackStore} from "@/stores/feedback";
import {ModulesService} from "@/modules/Configuracion/services/ModulesService.ts";

const modulesService = new ModulesService();

const appStore = storeApp();
const feedbackStore = useFeedbackStore();
const modules: any = ref<Modules[]>([]);

onBeforeMount(() => {
  getModules();
});

function getModules() {
  modulesService.findAll().then((response) => {
    modules.value = response.data.data;
  });
}

function toPath(module: Modules) {
  feedbackStore.showLoader();
  localStorage.setItem("module", JSON.stringify(module));
  appStore.setModuleState(module);
  setTimeout(() => {
    if (module.nombre == 'Ingresos') {
      window.location.href = "/ingresos/data-sources";
    } else {
      window.location.href = module.path;
    }
  }, 1000);
}
</script>