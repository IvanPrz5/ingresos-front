<template>
  <v-card max-height="280">
    <v-card-title class="d-flex align-center">
      Datos del Receptor
      <v-spacer></v-spacer>
      <v-divider class="mx-2" inset vertical></v-divider>
      <v-btn color="primary" @click="openContribuyentesListDialog()">
        <v-icon>mdi-magnify</v-icon>
      </v-btn>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text class="pa-5">
      <v-form>
        <v-row no-gutters>
          <v-col cols="12" class="pb-4">
            <div class="info-fiscal pa-2">
              <div class="mb-1">
                <span class="font-weight-bold">Nombre / Razón Social:</span>
                Municipio de No Se Que Poner Aasd Aasdasdq
              </div>
              <div class="mb-1">
                <span class="font-weight-bold">RFC:</span>
                AJDL123NLKN123
              </div>
              <div class="mb-1">
                <span class="font-weight-bold">Código Postal:</span>
                61405
              </div>
              <div>
                <span class="font-weight-bold">Régimen Fiscal:</span>
                616 - Sin Obligaciones Fiscales
              </div>
            </div>
          </v-col>
          <v-col cols="12">
            <v-autocomplete
              label="Uso de CFDI"
              variant="outlined"
              density="compact"
              :items="itemsUsoCfdi"
              :item-title="(item) => `${item.clave} - ${item.descripcion}`"
              :rules="[Rules.required]"
              return-object
            />
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
  </v-card>
  <v-dialog v-model="contibuyentesListDialog" width="1000">
    <Contribuyentes></Contribuyentes>
  </v-dialog>
</template>

<script setup lang="ts">
import {onMounted, ref} from "vue";
import Contribuyentes from "@/modules/Facturacion/pages/Contribuyentes/Contribuyentes.vue";
import {UsoCfdiService} from "@/modules/Facturacion/services/UsoCfdiService.ts";
import type {CatalogoBase} from "@/modules/Facturacion/classes/CatalogoBase.ts";
import Rules from "@/utils/Rules.ts";

const usoCfdiService = new UsoCfdiService();

const contibuyentesListDialog = ref(false);
const itemsUsoCfdi = ref<CatalogoBase[]>([]);

onMounted(() => {
  findAllUsoCfdiByReFiscalContrib();
})

function openContribuyentesListDialog() {
  contibuyentesListDialog.value = true;
}

function findAllUsoCfdiByReFiscalContrib() {
  usoCfdiService.findAllUsoCfdiByReFiscalContrib()
    .then((response) => {
      itemsUsoCfdi.value = response.data.data;
    })
}
</script>

<style scoped>
.info-fiscal {
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.02);
}
</style>
