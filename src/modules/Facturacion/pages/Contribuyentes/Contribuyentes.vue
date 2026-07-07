<template>
  <v-card>
    <v-card-title class="d-flex align-center">
      Lista de Contribuyentes
      <v-spacer></v-spacer>
      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        label="Buscar"
        variant="outlined"
        density="compact"
        hide-details
        autofocus
      ></v-text-field>
      <v-divider class="mx-2" inset vertical></v-divider>
      <v-btn color="primary" @click="openContribuyenteFormDialog()">
        <v-icon>
          mdi-plus
        </v-icon>
      </v-btn>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text>
      <v-data-table
        :headers="headers"
        :items="desserts"
        :search="search"
        class="text-body-small"
        density="compact"
        striped="even"
        items-per-page="-1"
        hide-default-footer
      >
        <template v-slot:[`item.actions`]="{item}">
          <v-btn
            color="primary"
            variant="text"
            size="small"
            @click="edit(item)"
          >
            <v-icon>mdi-pencil</v-icon>
          </v-btn>
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
  <v-dialog v-model="contribuyenteFormDialog" width="1200">
    <ContribuyenteForm :id-contribuyente="idContribuyente"></ContribuyenteForm>
  </v-dialog>
</template>

<script setup lang="ts">
import {ref, onMounted} from "vue";
import {ContribuyenteService} from "@/modules/Ingresos/services/ContribuyenteService.ts";
import type {Contribuyente} from "@/modules/Ingresos/classes/Contribuyente.ts";
import ContribuyenteForm from "@/modules/Ingresos/components/Contribuyente/ContribuyenteForm.vue";

const contribuyenteService = new ContribuyenteService();

const headers = ref([
  {title: "ID", key: "id"},
  {title: "Nombre O Razón Social", key: "nombreCompletoOrRazonSocial"},
  {title: "RFC", key: "rfc"},
  {title: "Opciones", key: "actions"}
]);
const desserts = ref<Contribuyente[]>([]);
const search = ref("");
const contribuyenteFormDialog = ref(false);
const idContribuyente = ref<number, null>(null);

onMounted(() => {
  findAllContribuyentes();
})

function findAllContribuyentes() {
  contribuyenteService.findAll()
    .then((response) => {
      desserts.value = response.data.data;
    })
}

function openContribuyenteFormDialog() {
  contribuyenteFormDialog.value = true;
}

function edit(item: Contribuyente) {
  idContribuyente.value = item.id;
  contribuyenteFormDialog.value = true;
}
</script>
