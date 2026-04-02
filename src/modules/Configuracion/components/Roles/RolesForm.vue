<template>
  <v-card>
    <v-card-title> Formulario de Roles</v-card-title>
    <v-divider></v-divider>
    <v-card-text>
      <v-form ref="rolesForm" fast-fail @submit.prevent>
        <v-row no-gutters>
          <v-col v-if="props.idRol" cols="12" class="d-flex justify-end">
            <v-switch
                v-model="roles.status"
                label="Status"
                color="primary"
                hide-details
                inset
            ></v-switch>
          </v-col>
          <v-col cols="12">
            <v-text-field
                v-model="roles.descripcion"
                label="Descripción"
                variant="outlined"
                density="compact"
                :rules="[Rules.required]"
            ></v-text-field>
          </v-col>
          <v-col cols="12" class="d-flex justify-end">
            <v-btn color="success" @click="save()">Guardar</v-btn>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script lang="ts" setup>
import {onMounted, ref} from "vue";
import {RolesService} from "../../services/RolesService";
import {Roles} from "../../classes/Roles";
import Rules from "@/utils/Rules";
import type {VForm} from "vuetify/components";

const emits = defineEmits(["rolesChange"]);
const props = defineProps({
  idRol: {
    type: [Number, null],
    required: true,
  },
});

const rolesService = new RolesService();

const roles = ref<Roles>(new Roles());
const rolesForm = ref<VForm | null>(null);

onMounted(() => {
  findRolById();
});

function findRolById() {
  if (props.idRol) {
    rolesService.findById(props.idRol).then((response) => {
      roles.value = response.data.data;
    });
  }
}

async function save() {
  const validate = await rolesForm.value?.validate();
  if (validate?.valid) {
    if (props.idRol) {
      roles.value.id = props.idRol;
    }
    rolesService.saveOrUpdate(roles.value).then(() => {
      emits("rolesChange");
    });
  }
}
</script>