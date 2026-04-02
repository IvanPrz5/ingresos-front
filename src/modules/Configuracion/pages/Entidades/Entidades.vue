<template>
  <v-card>
    <v-card-title class="pt-4 d-flex justify-center align-center" flat>
      Panel de entidades
      <v-spacer></v-spacer>
      <v-text-field
          v-model="search"
          label="Buscar"
          density="compact"
          variant="outlined"
          hide-details
      ></v-text-field>
      <v-divider class="mx-2" inset vertical></v-divider>
      <v-btn class="primary" color="primary" @click="add()">
        <v-icon>mdi-plus</v-icon>
      </v-btn>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text>
      <v-data-table
          :headers="headers"
          :items="desserts"
          :search="search"
          items-per-page="-1"
          hide-default-footer
      >
        <template v-slot:[`item.actions`]="{item}">
          <v-btn
              color="primary"
              variant="text"
              @click="edit(item)"
          >
            <v-icon size="small">mdi-pencil</v-icon>
          </v-btn>
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
  <v-dialog v-model="dialogEntidadForm" width="700">
    <EntidadesForm :id-entidad="idEntidad" @entidad-change="close"/>
  </v-dialog>
</template>

<script setup lang="ts">
import {onMounted, ref} from "vue";
import {EntidadesService} from "@/modules/Ingresos/services/EntidadesService.ts";
import {Entidades} from "@/modules/Ingresos/classes/Entidades.ts";
import EntidadesForm from "@/modules/Configuracion/components/Entidades/EntidadesForm.vue";

const entidadesService = new EntidadesService();

const search = ref("");
const headers = ref([
  {title: "ID", key: "id"},
  {title: "Razon Social", key: "razonSocial"},
  {title: "RFC", key: "rfc"},
  {title: "Codigo Postal", key: "codigoPostal"},
  {title: "Menu", key: "actions"},
]);
const desserts = ref<Entidades>([]);
const dialogEntidadForm = ref(false);
const idEntidad = ref<number | null>(null);

onMounted(() => {
  findAllEntidades();
})

function findAllEntidades() {
  entidadesService.findAll()
      .then((response) => {
        desserts.value = response.data.data;
      })
}

function add() {
  idEntidad.value = null;
  openDialogEntidadForm();
}

function edit(item: Entidades) {
  idEntidad.value = item.id;
  openDialogEntidadForm()
}

function openDialogEntidadForm() {
  dialogEntidadForm.value = true;
}

function close() {
  dialogEntidadForm.value = false;
  findAllEntidades();
}
</script>