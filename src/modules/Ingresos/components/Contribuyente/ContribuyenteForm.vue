<template>
  <v-card>
    <v-card-title>
      Formulario para Contribuyente
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text>
      <v-tabs v-model="tipoPersona">
        <v-tab value="fisica">Física</v-tab>
        <v-tab value="moral">Moral</v-tab>
      </v-tabs>
      <v-divider></v-divider>
      <v-tabs-window class="pt-5" v-model="tipoPersona">
        <v-tabs-window-item value="fisica">
          <v-form ref="contribuyenteForm" fast-fail @submit.prevent>
            <v-row no-gutters>
              <v-col cols="12" class="px-1">
                <v-text-field
                  v-model="contribuyente.nombre"
                  label="Nombre*"
                  variant="outlined"
                  density="compact"
                  maxLength="255"
                  :rules="[Rules.required]"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6" class="px-1">
                <v-text-field
                  v-model="contribuyente.primerApellido"
                  label="Primer Apellido*"
                  variant="outlined"
                  density="compact"
                  maxLength="255"
                  :rules="[Rules.required]"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6" class="px-1">
                <v-text-field
                  v-model="contribuyente.segundoApellido"
                  label="Segundo Apellido"
                  variant="outlined"
                  density="compact"
                  maxLength="255"
                ></v-text-field>
              </v-col>
              <v-col></v-col>
              <v-col cols="12" md="3" class="px-1">
                <div
                  class="dp-wrapper"
                  :class="{active: contribuyente.fechaNacimiento || isFocusedNacimiento}"
                >
                  <label>Fecha de nacimiento</label>
                  <VueDatePicker
                    v-model="contribuyente.fechaNacimiento"
                    model-type="yyyy-MM-dd"
                    format="dd/MM/yyyy"
                    :time-config="{ enableTimePicker: false }"
                    :text-input-options="{ format: 'dd/MM/yyyy', enterSubmit: true, tabSubmit: true, openMenu: false }"
                    @focus="isFocusedNacimiento = true"
                    @blur="isFocusedNacimiento = false"
                    :teleport="true"
                    auto-apply
                    text-input
                  />
                </div>
              </v-col>
              <v-col cols="12" md="3" class="px-1">
                <v-autocomplete
                  v-model="contribuyente.idGenero"
                  label="Genero"
                  variant="outlined"
                  density="compact"
                  :items="itemsGenero"
                  :item-title="(item) => `${item.clave} - ${item.descripcion}`"
                  return-object
                ></v-autocomplete>
              </v-col>
              <v-col cols="12" md="3" class="px-1">
                <v-text-field
                  v-model="contribuyente.rfc"
                  label="RFC*"
                  variant="outlined"
                  density="compact"
                  :rules="[Rules.required, Rules.rfc]"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="3" class="px-1">
                <v-text-field
                  v-model="contribuyente.curp"
                  label="CURP"
                  variant="outlined"
                  density="compact"
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-autocomplete
                  v-model="contribuyente.idRegimenFiscal"
                  label="Régimen Fiscal"
                  variant="outlined"
                  density="compact"
                  :items="itemsRegimenFiscal"
                  :item-title="(item) => `${item.clave} - ${item.descripcion}`"
                  :rules="[Rules.required]"
                  return-object
                ></v-autocomplete>
              </v-col>
            </v-row>
          </v-form>
        </v-tabs-window-item>
        <v-tabs-window-item value="moral">
          <v-form ref="contribuyenteForm" fast-fail @submit.prevent>
            <v-row no-gutters>
              <v-col cols="12" md="7" class="px-1">
                <v-text-field
                  v-model="contribuyente.razonSocial"
                  label="Razón Social*"
                  variant="outlined"
                  density="compact"
                  :rules="[Rules.required]"
                  maxLength="255"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="5" class="px-1">
                <v-text-field
                  v-model="contribuyente.rfc"
                  label="RFC*"
                  variant="outlined"
                  density="compact"
                  :rules="[Rules.required, Rules.rfc]"
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-autocomplete
                  v-model="contribuyente.idRegimenFiscal"
                  label="Régimen Fiscal"
                  variant="outlined"
                  density="compact"
                  :items="itemsRegimenFiscal"
                  :item-title="(item) => `${item.clave} - ${item.descripcion}`"
                  :rules="[Rules.required]"
                  return-object
                ></v-autocomplete>
              </v-col>
              <v-col cols="12" class="px-1">
                <v-switch
                  v-model="contribuyente.representanteLegal"
                  :label="contribuyente.representanteLegal ? '¿Cuenta con representante legal? Sí.' : '¿Cuenta con representante legal? No.'"
                  color="primary"
                  hide-details
                  inset
                >
                </v-switch>
              </v-col>
            </v-row>
            <v-divider class="mb-5"></v-divider>
            <v-row v-if="contribuyente.representanteLegal" no-gutters>
              <v-col cols="12" md="4" class="px1">
                <v-text-field
                  v-model="contribuyente.nombre"
                  label="Nombre del representante legal*"
                  variant="outlined"
                  density="compact"
                  :rules="[Rules.required]"
                  maxLength="255"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="4" class="px-1">
                <v-text-field
                  v-model="contribuyente.primerApellido"
                  label="Primer apellido del representante legal*"
                  variant="outlined"
                  density="compact"
                  maxLength="255"
                  :rules="[Rules.required]"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="4" class="px-1">
                <v-text-field
                  v-model="contribuyente.segundoApellido"
                  label="Segundo apellido del representante legal"
                  variant="outlined"
                  density="compact"
                  maxLength="255"
                ></v-text-field>
              </v-col>
            </v-row>
          </v-form>
        </v-tabs-window-item>
      </v-tabs-window>
    </v-card-text>
    <v-card-actions>
      <v-btn class="bg-success" @click="saveOrUpdate()">
        Guardar
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import {onMounted, ref, watch} from "vue";
import {Contribuyente} from "@/modules/Ingresos/classes/Contribuyente.ts";
import {VueDatePicker} from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css'
import {GeneroService} from "@/modules/Facturacion/services/GeneroService.ts";
import Rules from "@/utils/Rules.ts";
import {RegimenFiscalService} from "@/modules/Ingresos/services/RegimenFiscalService.ts";
import type {CatalogoBase} from "@/modules/Facturacion/classes/CatalogoBase.ts";
import type {VForm} from "vuetify/components";
import {ContribuyenteService} from "@/modules/Ingresos/services/ContribuyenteService.ts";

const props = defineProps({
  idContribuyente: {
    type: [Number, null],
    required: true
  }
})

const contribuyenteService = new ContribuyenteService();
const generoService = new GeneroService();
const regimenFiscalService = new RegimenFiscalService();

const contribuyenteForm = ref<VForm | null>(null);
const contribuyente = ref<Contribuyente>(new Contribuyente());
const isFocusedNacimiento = ref(false);
const tipoPersona = ref("fisica");
const itemsGenero = ref<CatalogoBase[]>([])
const itemsRegimenFiscal = ref<CatalogoBase[]>([]);

onMounted(() => {
  findContribuyenteById();
  findAllGeneros();
  findAllRegimensFiscales();
});

function findContribuyenteById() {
  if (props.idContribuyente) {
    contribuyenteService.findById(props.idContribuyente)
      .then((response) => {
        contribuyente.value = response.data.data;
        tipoPersona.value = contribuyente.value.personaFisica ? "fisica" : "moral";
      })
  }
}

function findAllGeneros() {
  generoService.findAll()
    .then((response) => {
      itemsGenero.value = response.data.data;
    })
}

function findAllRegimensFiscales() {
  regimenFiscalService.findAll()
    .then((response) => {
      itemsRegimenFiscal.value = response.data.data;
    })
}

async function saveOrUpdate() {
  const validate = await contribuyenteForm.value?.validate();
  if (validate?.valid) {
    contribuyente.value.personaFisica = tipoPersona.value == "fisica";
    contribuyenteService.saveOrUpdate(contribuyente.value)
      .then((response) => {
      })
  }
}

watch(() => contribuyente.value.tipoPersona,
  (newVal) => {
    if (newVal) {
      tipoPersona.value = "fisica"
    } else {
      tipoPersona.value = "moral";
    }
  }
)

watch(
  () => contribuyente.value.rfc,
  (rfc) => {
    if (rfc === 'XAXX010101000') {
      contribuyente.value.idRegimenFiscal =
        itemsRegimenFiscal.value.find(item => item.clave === '616');
    }
  }
);
</script>

<style scoped>
@import "ContribuyenteForm.scss";
</style>
