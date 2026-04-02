<template>
  <v-card>
    <v-card-title class="pt-4 d-flex justify-center align-center" flat>
      Asignar Roles
      <v-spacer></v-spacer>
      <v-text-field
          v-model="search"
          class="mr-2"
          label="Buscar"
          density="compact"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          hide-details
          autofocus
      ></v-text-field>
      <v-divider inset vertical></v-divider>
      <v-btn class="ml-2" color="primary" @click="openRolesFormDialog()">
        <v-icon>mdi-plus</v-icon>
      </v-btn>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text>
      <v-data-table
          :headers="headers"
          :items="roles"
          :search="search"
          density="compact"
          class="text-body-small"
          items-per-page="-1"
          hide-default-footer
      >
        <template v-slot:[`item.actions`]="{ item }">
          <!-- @vue-ignore -->
          <v-btn
              v-if="rolesUser.filter((r: any) => r.id === item.id).length < 1"
              variant="tonal"
              color="success"
              class="mr-2"
              size="small"
              @click="asignaRol(item)"
          >
            <v-icon>mdi-plus</v-icon>
          </v-btn>
          <v-btn
              v-else
              variant="tonal"
              color="error"
              class="mr-2"
              size="small"
              @click="quitarRol(item)"
          >
            <v-icon>mdi-delete</v-icon>
          </v-btn>
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
  <v-dialog v-model="rolesFormDialog" width="500">
    <RolesForm :id-rol="null" @roles-change="close()"></RolesForm>
  </v-dialog>
</template>

<script lang="ts" setup>
import {onMounted, ref} from "vue";
import {UsuariosRolesService} from "../../services/UsuariosRolesService";
import {RolesService} from "../../services/RolesService";
import RolesForm from "@/modules/Configuracion/components/Roles/RolesForm.vue";

const props = defineProps({
  idUsuario: {
    type: [Number, null],
    required: true,
  },
});

const rolesService = new RolesService();
const usuariosRolesService = new UsuariosRolesService();

const headers = ref([
  {title: "ID", key: "id"},
  {title: "Descripcion", key: "descripcion"},
  {title: "Acciones", key: "actions"},
]);
const roles = ref([]);
const rolesUser = ref([]);
const search = ref("");
const rolesFormDialog = ref(false);

onMounted(() => {
  findAllRoles();
});

function findAllRoles() {
  rolesService.findAll().then((response) => {
    roles.value = response.data.data;
    if (props.idUsuario && roles.value.length > 0) {
      usuariosRolesService
          .findRolesByUsuario(props.idUsuario)
          .then((response) => {
            rolesUser.value = response.data.data;
          });
    }
  });
}

function asignaRol(item: any) {
  if (props.idUsuario) {
    usuariosRolesService.asignaRol(props.idUsuario, item.id).then(() => {
      findAllRoles();
    });
  }
}

function quitarRol(item: any) {
  if (props.idUsuario) {
    usuariosRolesService.quitarRol(props.idUsuario, item.id).then(() => {
      findAllRoles();
    });
  }
}

function openRolesFormDialog() {
  rolesFormDialog.value = true;
}

function close() {
  rolesFormDialog.value = false;
  findAllRoles();
}
</script>