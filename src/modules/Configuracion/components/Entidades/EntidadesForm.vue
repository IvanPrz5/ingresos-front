<template>
  <v-card>
    <v-card-title flat>
      Formulario de entidad
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text>
      <v-form ref="entidadForm" fast-fail @submit.prevent>
        <v-row no-gutters>
          <v-col v-if="props.idEntidad" cols="12" class="d-flex justify-end">
            <v-switch
                v-model="entidad.status"
                label="Status"
                color="primary"
                hide-details
                inset
            ></v-switch>
          </v-col>
          <v-col cols="12" class="px-1 d-flex justify-end">
            <v-checkbox
                v-model="entidad.isFisica"
                class="mr-8"
                :label="entidad.isFisica ? 'Persona Física: Sí' : 'Persona Física : No' "
                hide-details
            ></v-checkbox>
            <v-checkbox
                v-model="entidad.origenRecurso"
                color="indigo"
                :label="entidad.origenRecurso ? 'SNCF: Si' : 'SNCF: No'"
                hide-details
            ></v-checkbox>
          </v-col>
          <v-col cols="12" class="px-1">
            <v-text-field
                v-model="entidad.razonSocial"
                label="Razon Social"
                density="compact"
                variant="outlined"
                :rules="[Rules.required]"
                required
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="4" class="px-1">
            <v-text-field
                v-model="entidad.rfc"
                label="RFC"
                density="compact"
                variant="outlined"
                :rules="[Rules.required]"
                required
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="4" class="px-1">
            <v-text-field
                v-model="entidad.curp"
                label="CURP"
                density="compact"
                variant="outlined"
                :rules="[Rules.required]"
                required
            >
            </v-text-field>
          </v-col>
          <v-col cols="12" md="4" class="px-1">
            <v-text-field
                v-model="entidad.codigoPostal"
                label="Codigo Postal"
                density="compact"
                variant="outlined"
                :rules="[Rules.required, Rules.number]"
                required
            ></v-text-field>
          </v-col>
          <v-col cols="12" class="px-1">
            <v-autocomplete
                v-model="entidad.idRegimenFiscal"
                label="Regimen Fiscal"
                variant="outlined"
                density="compact"
                :items="itemsRegimenFiscal"
                :item-title="(item) => `${item.clave} - ${item.descripcion}`"
                return-object
            ></v-autocomplete>
          </v-col>
          <v-col v-if="appStore.autorizadoState" cols="12" class="px-1">
            <v-text-field
                v-model="entidad.urlPac"
                label="URL PAC"
                density="compact"
                variant="outlined"
                required
            ></v-text-field>
          </v-col>
          <v-col v-if="appStore.autorizadoState" cols="12" md="6" class="px-1">
            <v-text-field
                v-model="entidad.usuarioPac"
                label="Usuario PAC"
                density="compact"
                variant="outlined"
                required
            ></v-text-field>
          </v-col>
          <v-col v-if="appStore.autorizadoState" cols="12" md="6" class="px-1">
            <v-text-field
                v-model="entidad.passwordPac"
                label="Contraseña PAC"
                density="compact"
                variant="outlined"
                required
            ></v-text-field>
          </v-col>
          <v-col v-if="appStore.autorizadoState" cols="12" class="px-1">
            <v-text-field
                v-model="entidad.formato"
                label="Formato"
                density="compact"
                variant="outlined"
                required
            ></v-text-field>
          </v-col>
          <v-col cols="12" class="px-1">
            <v-text-field
                v-model="entidad.cer"
                label="Archivo .cer"
                density="compact"
                variant="outlined"
                required
            ></v-text-field>
          </v-col>
          <v-col cols="12" class="px-1">
            <v-text-field
                v-model="entidad.key"
                label="Archivo .key"
                density="compact"
                variant="outlined"
                required
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="6" class="px-1">
            <v-text-field
                v-model="entidad.passwordKey"
                label="Contraseña .key"
                density="compact"
                variant="outlined"
                required
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="6" class="px-1">
            <v-text-field
                v-model="entidad.numCertificado"
                label="Número de certificado"
                density="compact"
                variant="outlined"
                required
            ></v-text-field>
          </v-col>
          <v-col cols="12" class="d-flex justify-end">
            <v-btn color="success" @click="saveOrUpdate()">
              Guardar
            </v-btn>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script lang="ts" setup>
import {onMounted, ref} from "vue";
import {Entidades} from "@/modules/Ingresos/classes/Entidades.ts";
import Rules from "@/utils/Rules.ts";
import {EntidadesService} from "@/modules/Ingresos/services/EntidadesService.ts";
import type {VForm} from "vuetify/components";
import {storeApp} from "@/stores/app.ts";
import {RegimenFiscalService} from "@/modules/Ingresos/services/RegimenFiscalService.ts";

const emits = defineEmits(["entidadChange"]);
const props = defineProps({
  idEntidad: {
    type: [Number, null],
    required: true
  }
})

const regimenFiscalService = new RegimenFiscalService();
const entidadesService = new EntidadesService();

const appStore = storeApp();
const entidad = ref<Entidades>(new Entidades());
const entidadForm = ref<VForm | null>(null);
const itemsRegimenFiscal = ref([]);

onMounted(() => {
  findAllRegimenFiscal();
  if (props.idEntidad) {
    findEntidadById();
  }
});

function findAllRegimenFiscal() {
  regimenFiscalService.findAll()
      .then((response) => {
        itemsRegimenFiscal.value = response.data.data;
      })
}

async function saveOrUpdate() {
  const valid = await entidadForm.value?.validate();
  if (valid) {
    entidadesService.saveOrUpdate(entidad.value)
        .then(() => {
          emits("entidadChange")
        })
  }
}

function findEntidadById() {
  entidadesService.findById(props.idEntidad)
      .then((response) => {
        entidad.value = response.data.data;
      })
}

</script>