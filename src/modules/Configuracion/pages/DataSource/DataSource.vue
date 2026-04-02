<template>
  <v-card>
    <v-card-title class="pt-4 d-flex justify-center align-center" flat>
      Panel de Data Sources
      <v-spacer></v-spacer>
      <v-text-field
          v-model="search"
          class="mr-2"
          label="Buscar"
          density="compact"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          hide-details
          autofocus
      ></v-text-field>
      <v-divider class="mx-3" inset vertical></v-divider>
      <v-btn color="primary" @click="open()">
        <v-icon> mdi-plus</v-icon>
      </v-btn>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text class="no-margin-top">
      <v-data-table
          v-if="desserts.length > 0"
          v-model:expanded="expanded"
          :search="search"
          :headers="headers"
          :items="desserts"
          item-value="id"
          items-per-page="-1"
          hide-default-footer
      >
        <template v-slot:[`item.actions`]="{ item }">
          <v-btn variant="text" color="success" @click="selectDataSource(item)">
            <v-icon>mdi-check</v-icon>
          </v-btn>
          <v-menu v-if="appStore.autorizadoState">
            <template v-slot:activator="{ props }">
              <v-btn variant="text" color="primary" v-bind="props">
                <v-icon>mdi-dots-vertical</v-icon>
              </v-btn>
            </template>
            <v-list density="compact" nav>
              <v-list-item class="cursor-pointer" @click="edit(item)">
                <template v-slot:prepend>
                  <v-icon size="x-small">mdi-pencil</v-icon>
                </template>
                <v-list-item-title> Editar</v-list-item-title>
              </v-list-item>
              <v-list-item
                  class="cursor-pointer"
                  @click="initDataSource(item)"
              >
                <template v-slot:prepend>
                  <v-icon size="small">mdi-ray-start-arrow</v-icon>
                </template>
                <v-list-item-title>Inicializar</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
      <v-empty-state
          v-else
          icon="mdi-magnify"
          title="Sin Resultados"
          text="No se encontraron Data Sources."
      >
      </v-empty-state>
    </v-card-text>
  </v-card>
  <v-dialog v-model="dialogDataSourceForm" width="500">
    <DataSourceForm
        :idDataSource="idDataSource"
        @data-source-change="close()"
    ></DataSourceForm>
  </v-dialog>
</template>

<script lang="ts" setup>
import {ref, onMounted} from "vue";
import {storeApp} from "@/stores/app";
import DataSourceForm from "@/modules/Configuracion/components/DataSource/DataSourceForm.vue";
import {DataSourceService} from "@/modules/Configuracion/services/DataSourceService.ts";
import {UsuariosDataSourceService} from "@/modules/Configuracion/services/UsuariosDataSourceService.ts";
import type {DataSource} from "@/modules/Configuracion/classes/DataSource.ts";
import {EntidadesService} from "@/modules/Ingresos/services/EntidadesService.ts";

const dataSourceService = new DataSourceService();
const entidadesService = new EntidadesService();
const usuariosDataSourceService = new UsuariosDataSourceService();

const appStore = storeApp();
const headers = ref([
  {title: "ID", key: "id"},
  {title: "Razon Social", key: "razonSocial"},
  {title: "RFC", key: "rfc"},
  {title: "Opciones", key: "actions"},
]);
const desserts = ref<DataSource[]>([]);
const expanded = ref([]);
const search = ref("");
const dialogDataSourceForm = ref(false);
const idDataSource = ref<number | null>(null);

onMounted(() => {
  getAllDataSources();
});

function getAllDataSources() {
  if (appStore.usuario) {
    dataSourceService.findAll().then((response) => {
      if (response.data.data.length > 1) {
        desserts.value = response.data.data;
      } else {
        localStorage.setItem("selectedDataSource", JSON.stringify(response.data.data[0]));
        window.location.href = "/ingresos/home-ingresos"
      }
    });
  }
}

function selectDataSource(item: any) {
  usuariosDataSourceService.seleccionarDataSource(item.id)
      .then((response) => {
        localStorage.setItem("selectedDataSource", JSON.stringify(response.data.data));
        selectFirstEntidad();
      })
}

function selectFirstEntidad() {
  entidadesService.findAll().then((response) => {
    localStorage.setItem("entidad", JSON.stringify(response.data.data[0]));
    window.location.href = "/ingresos/home-ingresos"
  });
}

function initDataSource(item: any) {
  if (item.id) {
    dataSourceService.initDatasource(item.id).then(() => {
      getAllDataSources();
    });
  }
}

function open() {
  idDataSource.value = null;
  dialogDataSourceForm.value = true;
}

function edit(item: any) {
  idDataSource.value = item.id;
  dialogDataSourceForm.value = true;
}

function close() {
  dialogDataSourceForm.value = false;
  idDataSource.value = null;
  getAllDataSources();
}
</script>