<template>
  <v-card>
    <v-card-title>Formulario de Data Source</v-card-title>
    <v-divider></v-divider>
    <v-card-text>
      <v-form ref="dataSourceForm" fast-fail @submit.prevent>
        <v-row no-gutters>
          <v-col v-if="props.idDataSource" cols="12" class="d-flex justify-end">
            <v-switch
                v-model="dataSource.status"
                label="Status"
                color="primary"
                hide-details
                inset
            ></v-switch>
          </v-col>
          <v-col cols="12">
            <v-text-field
                v-model="dataSource.razonSocial"
                label="Razon Social"
                variant="outlined"
                density="compact"
                :rules="[Rules.required]"
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
                v-model="dataSource.rfc"
                label="RFC"
                variant="outlined"
                density="compact"
                :rules="[Rules.required]"
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
                v-model="dataSource.nameDatabase"
                label="Nombre de la base de datos"
                variant="outlined"
                density="compact"
                :rules="[Rules.required]"
            ></v-text-field>
          </v-col>
          <v-col class="d-flex justify-end">
            <v-btn color="success" @click="saveOrUpdate()">Guardar</v-btn>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script lang="ts" setup>
import {onMounted, ref} from "vue";
import Rules from "@/utils/Rules";
import type {VForm} from "vuetify/components";
import {DataSourceService} from "@/modules/Configuracion/services/DataSourceService.ts";
import {DataSource} from "@/modules/Configuracion/classes/DataSource.ts";

const emits = defineEmits(["dataSourceChange"]);
const props = defineProps({
  idDataSource: {
    type: [Number, null],
    required: true,
  },
});

const dataSourceService = new DataSourceService();
const dataSource = ref<DataSource>(new DataSource());
const dataSourceForm = ref<VForm | null>(null);

onMounted(() => {
  findById();
});

function findById() {
  if (props.idDataSource) {
    dataSourceService.findById(props.idDataSource).then((response) => {
      dataSource.value = response.data.data;
    });
  }
}

async function saveOrUpdate() {
  const validate = await dataSourceForm.value?.validate();
  if (validate?.valid) {
    if (props.idDataSource) {
      dataSource.value.id = props.idDataSource;
    }
    dataSourceService.saveOrUpdate(dataSource.value).then(() => {
      emits("dataSourceChange");
    });
  }
}
</script>