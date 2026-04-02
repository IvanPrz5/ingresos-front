<template>
  <v-card>
    <v-card-title class="pt-4 d-flex justify-center align-center" flat>
      Panel de usuarios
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
      <v-btn class="ml-2" color="primary" @click="open()"
      >
        <v-icon>mdi-plus</v-icon>
      </v-btn
      >
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text>
      <v-data-table
          :headers="headers"
          :items="desserts"
          :search="search"
          items-per-page="-1"
          hide-default-footer
      >
        <template v-slot:[`item.actions`]="{ item }">
          <v-menu>
            <template v-slot:activator="{ props }">
              <v-btn variant="text" color="primary" v-bind="props">
                <v-icon>mdi-dots-vertical</v-icon>
              </v-btn>
            </template>
            <v-list density="compact" nav>
              <v-list-item class="cursor-pointer" @click="edit(item)">
                <template v-slot:prepend>
                  <v-icon size="small">mdi-pencil</v-icon>
                </template>
                <v-list-item-title> Editar</v-list-item-title>
              </v-list-item>
              <v-list-item
                  class="cursor-pointer"
                  @click="openUsuarioRolesDialog(item)"
              >
                <template v-slot:prepend>
                  <v-icon size="small"> mdi-account-group</v-icon>
                </template>
                <v-list-item-title> Roles</v-list-item-title>
              </v-list-item>
              <v-list-item
                  class="cursor-pointer"
                  @click="openUsuarioEntidadesDialog(item)"
              >
                <template v-slot:prepend>
                  <v-icon size="small">mdi-bank</v-icon>
                </template>
                <v-list-item-title> Entidades</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
  <v-dialog v-model="usuariosFormDialog" width="500">
    <UsuariosForm
        :id-usuario="idUsuario"
        @usuarios-change="close"
    ></UsuariosForm>
  </v-dialog>
  <v-dialog v-model="usuariosRolesDialog" width="650">
    <UsuariosRoles :id-usuario="idUsuario"></UsuariosRoles>
  </v-dialog>
  <v-dialog v-model="usuarioDataSourceDialog" width="800">
    <UsuariosDataSource :id-usuario="idUsuario"/>
  </v-dialog>
</template>

<script lang="ts" setup>
import {onMounted, ref} from "vue";
import {storeApp} from "@/stores/app";
import {UsuariosService} from "../../services/UsuariosService";
import {Usuarios} from "../../classes/Usuarios";
import UsuariosForm from "@/modules/Configuracion/components/Usuarios/UsuariosForm.vue";
import UsuariosRoles from "@/modules/Configuracion/components/UsuariosRoles/UsuariosRoles.vue";
import UsuariosDataSource from "@/modules/Configuracion/components/UsuariosDataSource/UsuariosDataSource.vue";

const usuariosService = new UsuariosService();

const appStore = storeApp();
const headers = ref([
  {title: "ID", key: "id"},
  {title: "Nombre", key: "nombre"},
  {title: "Apellido", key: "apPaterno"},
  {title: "Email", key: "email"},
  {title: "Acciones", key: "actions"},
]);
const desserts = ref<Usuarios[]>([]);
const search = ref("");
const usuariosFormDialog = ref(false);
const usuariosRolesDialog = ref(false);
const usuarioDataSourceDialog = ref(false);
const idUsuario = ref<number | null>(null);

onMounted(() => {
  findAllUsuarios();
});

function findAllUsuarios() {
  if (appStore.autorizadoState) {
    usuariosService.findAll().then((response) => {
      desserts.value = response.data.data;
    });
  }
}

function open() {
  idUsuario.value = null;
  usuariosFormDialog.value = true;
}

function edit(item: Usuarios) {
  idUsuario.value = item.id;
  usuariosFormDialog.value = true;
}

function close() {
  usuariosFormDialog.value = false;
  findAllUsuarios();
}

function openUsuarioRolesDialog(item: Usuarios) {
  idUsuario.value = item.id;
  usuariosRolesDialog.value = true;
}

function openUsuarioEntidadesDialog(item: Usuarios) {
  idUsuario.value = item.id;
  usuarioDataSourceDialog.value = true;
}
</script>