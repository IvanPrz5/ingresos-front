<template>
  <v-card>
    <v-card-title class="d-flex align-center">
      Datos de la factura
      <v-spacer></v-spacer>
      <v-btn variant="plain" elevation="0" disabled></v-btn>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text class="pa-5">
      <v-form>
        <v-row no-gutters>
          <v-col cols="12" lg="6" class="px-1">
            <v-autocomplete
              label="Tipo de Comprobante"
              variant="outlined"
              density="compact"
              :items="tipoComprobanteItems"
              :item-title="(item) => `${item.clave} - ${item.descripcion}`"
              :rules="[Rules.required]"
            >
            </v-autocomplete>
          </v-col>
          <v-col cols="12" lg="6" class="px-1">
            <div
              class="dp-wrapper"
              :class="{active: fechaFactura || isFocusedFactura}"
            >
              <label>Fecha de factura</label>
              <VueDatePicker
                v-model="fechaFactura"
                :format="formatDisplay"
                :input-attrs="{state: fechaFactura != null}"
                @focus="isFocusedFactura = true"
                @blur="isFocusedFactura = false"
                :teleport="true"
                auto-apply
                text-input
                :min-date="minFecha"
                :max-date="hoy"
                :dark="theme.global.current.value.dark"
              />
            </div>
          </v-col>
          <v-col cols="12" lg="6" class="px-1">
            <v-autocomplete
              label="Forma de pago"
              variant="outlined"
              density="compact"
              :items="formaPagoItems"
              :item-title="(item) => `${item.clave} - ${item.descripcion}`"
              :rules="[Rules.required]"
              return-object
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" lg="6" class="px-1">
            <v-autocomplete
              label="Metodo de pago"
              variant="outlined"
              density="compact"
              :items="metodoPagoItems"
              :item-title="(item) => `${item.clave} - ${item.descripcion}`"
              :rules="[Rules.required]"
              return-object
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" lg="6" class="px-1">
            <v-text-field
              label="Folio"
              density="compact"
              variant="outlined"
            ></v-text-field>
          </v-col>
          <v-col cols="12" lg="6" class="px-1">
            <v-text-field
              label="Serie"
              variant="outlined"
              density="compact"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import {onMounted, ref} from "vue";
import {VueDatePicker} from "@vuepic/vue-datepicker";
import '@vuepic/vue-datepicker/dist/main.css'
import {TipoComprobanteService} from "@/modules/Facturacion/services/TipoComprobanteService.ts";
import type {CatalogoBase} from "@/modules/Facturacion/classes/CatalogoBase.ts";
import {FormaPagoService} from "@/modules/Facturacion/services/FormaPagoService.ts";
import {MetodoPagoService} from "@/modules/Facturacion/services/MetodoPagoService.ts";
import Rules from "@/utils/Rules.ts";
import {useTheme} from 'vuetify'

const tipoComprobanteService = new TipoComprobanteService();
const formaPagoService = new FormaPagoService();
const metodoPagoService = new MetodoPagoService();

const fechaFactura = ref(new Date());
// Fechas límite ejemplo
const hoy = new Date();
const minFecha = new Date();
minFecha.setDate(hoy.getDate() - 3);

// Formato visual del datepicker
const formatDisplay = (date: Date) => {
  if (!date) return "";
  return date.toLocaleString("es-MX", {hour12: false});
};

const isFocusedFactura = ref(false);
const tipoComprobanteItems = ref<CatalogoBase[]>([]);
const formaPagoItems = ref<CatalogoBase[]>([]);
const metodoPagoItems = ref<CatalogoBase[]>([]);
const theme = useTheme();

onMounted(() => {
  findAllTipoComprobante();
  findAllFormaPago();
  findAllMetodoPago();
})

function findAllTipoComprobante() {
  tipoComprobanteService.findAll()
    .then((response) => {
      tipoComprobanteItems.value = response.data.data;
    })
}

function findAllFormaPago() {
  formaPagoService.findAll()
    .then((response) => {
      formaPagoItems.value = response.data.data;
    })
}

function findAllMetodoPago() {
  metodoPagoService.findAll()
    .then((response) => {
      metodoPagoItems.value = response.data.data;
    })
}

</script>

<style scoped>
@import "DatosFacturaForm.scss";
</style>

