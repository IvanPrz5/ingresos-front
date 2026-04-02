<template>
  <v-card>
    <v-card-title>
      <v-card-title>Data Sources del usuario</v-card-title>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text>
      <v-data-table
          :headers="headers"
          :items="desserts"
          class="text-body-small"
          density="compact"
          item-value="id"
          items-per-page="-1"
          hide-default-footer
      >
        <template v-slot:[`item.actions`]="{ item }">
          <!-- @vue-ignore -->
          <v-btn
              v-if="
              dataSourceUsuario.filter((r: any) => r.id === item.id).length < 1
            "
              variant="tonal"
              color="success"
              class="mr-2"
              size="small"
              @click="asignaEntidad(item)"
          >
            <v-icon>mdi-plus</v-icon>
          </v-btn>
          <v-btn
              v-else
              variant="tonal"
              color="error"
              class="mr-2"
              size="small"
              @click="quitarEntidad(item)"
          >
            <v-icon>mdi-delete</v-icon>
          </v-btn>
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
</template>

<script lang="ts" setup>
import {ref, onMounted} from "vue";
import {DataSourceService} from "../../services/DataSourceService.ts";
import {UsuariosDataSourceService} from "@/modules/Configuracion/services/UsuariosDataSourceService.ts";

const props = defineProps({
  idUsuario: {
    type: [Number, null],
    required: true,
  },
});

const dataSourceService = new DataSourceService();
const usuarioDataSourceService = new UsuariosDataSourceService();

const headers = ref([
  {title: "ID", key: "id"},
  {title: "Razon Social", key: "razonSocial"},
  {title: "RFC", key: "rfc"},
  {title: "Menu", key: "actions"},
]);
const desserts = ref([]);
const dataSourceUsuario = ref([]);

onMounted(() => {
  findAllDataSource();
});

function findAllDataSource() {
  dataSourceService.findAll().then((response) => {
    desserts.value = response.data.data;
    if (props.idUsuario) {
      usuarioDataSourceService
          .findDataSourceByUsuario(props.idUsuario)
          .then((response) => {
            dataSourceUsuario.value = response.data.data;
          });
    }
  });
}

function asignaEntidad(item: any) {
  if (props.idUsuario) {
    usuarioDataSourceService.asignaDataSource(props.idUsuario, item.id).then(() => {
      findAllDataSource();
    });
  }
}

function quitarEntidad(item: any) {
  if (props.idUsuario) {
    usuarioDataSourceService.quitarDataSource(props.idUsuario, item.id).then(() => {
      findAllDataSource();
    });
  }
}
</script>