<template>
  <v-row no-gutters>
    <v-col cols="12" class="px-2 mb-2">
      <v-card>
        <v-card-text class="d-flex justify-center align-center">
          Modúlo de Facturación
          <v-spacer></v-spacer>
          <v-divider class="mx-2" inset vertical></v-divider>
          <v-btn class="mx-1" color="success" size="small" icon>
            <v-icon size="24">mdi-bell</v-icon>
            <v-tooltip activator="parent" location="bottom">
              Timbrar
            </v-tooltip>
          </v-btn>
          <v-btn class="mx-1" color="info" size="small" icon>
            <v-icon size="24">mdi-file-pdf-box</v-icon>
            <v-tooltip activator="parent" location="bottom">
              Vista previa
            </v-tooltip>
          </v-btn>
          <v-btn class="mx-1" color="secondary" size="small" icon>
            <v-icon size="24">mdi-content-save</v-icon>
            <v-tooltip activator="parent" location="bottom">
              Guardar
            </v-tooltip>
          </v-btn>
          <v-btn class="mx-1" color="warning" size="small" icon @click="openEmailFormDialog()">
            <v-icon size="24">mdi-email</v-icon>
            <v-tooltip activator="parent" location="bottom">
              Enviar por correo
            </v-tooltip>
          </v-btn>
          <v-btn class="mx-1" color="error" size="small" icon>
            <v-icon size="24">mdi-broom</v-icon>
            <v-tooltip activator="parent" location="bottom">
              Limpiar campos
            </v-tooltip>
          </v-btn>
        </v-card-text>
      </v-card>
    </v-col>
    <v-col cols="12" lg="6" class="px-2 py-2">
      <DatosFacturaForm></DatosFacturaForm>
    </v-col>
    <v-col class="px-2 py-2">
      <DatosReceptorForm></DatosReceptorForm>
    </v-col>
    <v-col cols="12" class="px-2 py-2">
      <v-card>
        <v-card-title class="d-flex align-center">
          Lista de conceptos
          <v-spacer></v-spacer>
          <v-divider class="mx-2" inset vertical></v-divider>
          <v-btn
            color="primary"
            @click="openConceptoFormDialog()"
          >
            <v-icon>mdi-plus</v-icon>
          </v-btn>
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text>
          <v-data-table
            :headers="headers"
            :items="desserts"
            class="text-body-small"
            density="compact"
            :items-per-page="-1"
            hide-default-footer
          >
            <template v-slot:[`item.actions`]="{ item }">
              <v-btn variant="text" color="primary">
                <v-icon>mdi-pencil</v-icon>
              </v-btn>
            </template>
          </v-data-table>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
  <v-dialog v-model="conceptoFormDialog" width="1000">
    <ConceptoFacturaForm @close-concepto-factura-dialog="close()"></ConceptoFacturaForm>
  </v-dialog>
  <v-dialog v-model="emailFormDialog" width="500">
    <EmailForm @close-email-form-dialog="closeEmailFormDialog()"></EmailForm>
  </v-dialog>
</template>

<script setup lang="ts">
import {ref, shallowRef} from "vue";
import DatosFacturaForm from "@/modules/Facturacion/components/DatosFacturaForm/DatosFacturaForm.vue";
import DatosReceptorForm from "@/modules/Facturacion/components/DatosReceptorForm/DatosReceptorForm.vue";
import ConceptoFacturaForm from "@/modules/Facturacion/components/ConceptoFacturaForm/ConceptoFacturaForm.vue";
import EmailForm from "@/modules/Facturacion/components/EmailForm/EmailForm.vue";

const headers = ref([
  {title: "Concepto", key: "concepto"},
  {title: "Clave de Producto ó Servicio", key: "claveProdServ"},
  {title: "Clave de Unidad", key: "claveUnidad"},
  {title: "Cantidad", key: "cantidad"},
  {title: "Valor Unitario", key: "valorUnitario"},
  {title: "Descuento", key: "descuento"},
  {title: "Total", key: "total"},
  {title: "Objeto Imp", key: "objetoImp"},
  {title: "Opciones", key: "actions"}
]);
const desserts = ref([
  {
    //MAXIMO 90 CARACTERES
    concepto: "IMPUESTO SOBRE AUTOMÓVILES NUEVOS (ISAN) CORRESPONDIENTE AL MES DE JUNIO DE 2024, ASASD 2024",
    claveProdServ: "93151500.- Administración pública",
    claveUnidad: "ACT.- Actividad",
    cantidad: "1.00",
    valorUnitario: "3635.40",
    descuento: "0.00",
    total: "3635.40",
    objetoImp: "01-No objeto de Impuesto"
  }
]);
const conceptoFormDialog = ref(false);
const emailFormDialog = ref(false);

function openConceptoFormDialog() {
  conceptoFormDialog.value = true;
}

function openEmailFormDialog() {
  emailFormDialog.value = true;
}

function closeEmailFormDialog() {
  emailFormDialog.value = false;
}

function close() {
  conceptoFormDialog.value = false;
}
</script>
