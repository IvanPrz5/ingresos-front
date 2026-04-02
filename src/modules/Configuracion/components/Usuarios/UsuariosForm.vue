<template>
  <v-card>
    <v-card-title> Formulario de Usuarios</v-card-title>
    <v-divider></v-divider>
    <v-card-text>
      <v-form ref="usuariosForm" fast-fail @submit.prevent>
        <v-row no-gutters>
          <v-col v-if="props.idUsuario" cols="12" class="d-flex justify-end">
            <v-switch
                v-model="usuarios.status"
                label="Status"
                color="primary"
                hide-details
                inset
            ></v-switch>
          </v-col>
          <v-col cols="12">
            <v-text-field
                v-model="usuarios.nombre"
                label="Nombre"
                variant="outlined"
                density="compact"
                :rules="[Rules.required]"
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
                v-model="usuarios.apPaterno"
                label="Apellido"
                variant="outlined"
                density="compact"
                :rules="[Rules.required]"
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
                v-model="usuarios.email"
                label="Email"
                variant="outlined"
                density="compact"
                :rules="[Rules.required]"
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
                v-model="usuarios.password"
                label="Contraseña"
                variant="outlined"
                density="compact"
                :rules="[Rules.required]"
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-date-input
                v-model="usuarios.fechaNacimiento"
                label="Fecha de Nacimiento"
                placeholder="dd/mm/yyyy"
                variant="outlined"
                density="compact"
                prepend-icon=""
                prepend-inner-icon="mdi-calendar"
                :value="DateUtils.customFormatter(usuarios.fechaNacimiento)"
                :formatters="DateUtils.customFormatter"
                :rules="[Rules.required]"
            ></v-date-input>
          </v-col>
          <v-col cols="12">
            <v-text-field
                v-model="usuarios.telefono"
                label="Telefono"
                variant="outlined"
                density="compact"
                :rules="[Rules.required, Rules.number]"
            ></v-text-field>
          </v-col>
          <v-col cols="12" class="d-flex justify-end">
            <v-btn color="success" @click="saveOrUpdate()">Guardar</v-btn>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script lang="ts" setup>
import {onMounted, ref} from "vue";
import {Usuarios} from "../../classes/Usuarios";
import {UsuariosService} from "../../services/UsuariosService";
import Rules from "@/utils/Rules";
import {DateUtils} from "@/utils/DateUtils";
import type {VForm} from "vuetify/components";

const emits = defineEmits(["usuarios-change"]);
const props = defineProps({
  idUsuario: {
    type: [Number, null],
    required: true,
  },
});

const usuariosService = new UsuariosService();
const usuarios = ref<Usuarios>(new Usuarios());
const usuariosForm = ref<VForm | null>(null);

onMounted(() => {
  findUsuarioById();
});

function findUsuarioById() {
  if (props.idUsuario) {
    usuariosService.findById(props.idUsuario).then((response) => {
      usuarios.value = response.data.data;
      usuarios.value.fechaNacimiento = new Date(usuarios.value.fechaNacimiento);
    });
  }
}

async function saveOrUpdate() {
  const validate = await usuariosForm.value?.validate();
  if (validate?.valid) {
    usuariosService.saveOrUpdate(usuarios.value).then(() => {
      emits("usuarios-change");
    });
  }
}
</script>