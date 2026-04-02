<template>
  <v-card>
    <v-card-title class="pt-4 d-flex justify-center align-center" flat>
      Panel de Roles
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
      <v-btn class="ml-2" color="primary" @click="open()">
        <v-icon> mdi-plus</v-icon>
      </v-btn>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text class="no-margin-top">
      <v-data-table
          :headers="headers"
          :items="desserts"
          :search="search"
          striped="even"
          items-per-page="-1"
          fixed-header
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
              <v-list-item class="cursor-pointer" @click="openMenus(item)">
                <template v-slot:prepend>
                  <v-icon size="small"> mdi-menu</v-icon>
                </template>
                <v-list-item-title> Menús</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
          <!-- <v-btn
            color="primary"
            size="small"
            variant="tonal"
            class="mr-2"
            @click="edit(item)"
          >
            <v-icon> mdi-pencil </v-icon>
          </v-btn> -->
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
  <v-dialog v-model="rolesFormDialog" width="500">
    <RolesForm :id-rol="idRol" @roles-change="close()"></RolesForm>
  </v-dialog>
  <v-dialog v-model="menusUsuariosDialog" width="700">
    <Menus :id-rol="idRol" :menus-usuario="menusUsuarioProp"></Menus>
  </v-dialog>
</template>

<script lang="ts" setup>
import {onMounted, ref} from "vue";
import {RolesService} from "../../services/RolesService";
import {storeApp} from "@/stores/app";
import Menus from "@/modules/Configuracion/pages/Menus/Menus.vue";
import RolesForm from "@/modules/Configuracion/components/Roles/RolesForm.vue";
import type {Roles} from "@/modules/Configuracion/classes/Roles.ts";

const rolesService = new RolesService();

const appStore = storeApp();
const headers = ref([
  {title: "ID", key: "id"},
  {title: "Descripcion", key: "descripcion"},
  {title: "Menu", key: "actions"},
]);
const desserts = ref<Roles[]>([]);
const search = ref("");
const rolesFormDialog = ref(false);
const idRol = ref<number | null>(null);
const menusUsuariosDialog = ref(false);
const menusUsuarioProp = ref(true);

onMounted(() => {
  findAllRoles();
});

function findAllRoles() {
  if (appStore.autorizadoState) {
    rolesService.findAll().then((response) => {
      desserts.value = response.data.data;
    });
  }
}

function open() {
  idRol.value = null;
  rolesFormDialog.value = true;
}

function edit(item: Roles) {
  idRol.value = item.id;
  rolesFormDialog.value = true;
}

function close() {
  rolesFormDialog.value = false;
  findAllRoles();
}

function openMenus(item: Roles) {
  idRol.value = item.id;
  menusUsuariosDialog.value = true;
}
</script>