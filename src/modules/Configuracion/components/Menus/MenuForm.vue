<template>
  <v-card>
    <v-card-title>Formulario de Menu</v-card-title>
    <v-divider></v-divider>
    <v-card-text>
      <v-form ref="menuForm" fast-fail @submit.prevent>
        <v-row no-gutters>
          <v-col v-if="props.idMenu" cols="12" class="d-flex justify-end">
            <v-switch
                v-model="menu.status"
                label="Status"
                color="primary"
                hide-details
                inset
            ></v-switch>
          </v-col>
          <v-col cols="12">
            <v-text-field
                v-model="menu.descripcion"
                label="Descripcion"
                variant="outlined"
                density="compact"
                :rules="[Rules.required]"
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
                v-model="menu.ruta"
                label="Ruta"
                variant="outlined"
                density="compact"
                :rules="[Rules.required]"
            ></v-text-field>
          </v-col>
          <v-col cols="12">
            <v-text-field
                v-model="menu.icon"
                label="Icon"
                variant="outlined"
                density="compact"
                :rules="[Rules.required]"
            ></v-text-field>
          </v-col>
          <v-col v-if="!idMenuDepende" cols="12">
            <v-select
                v-model="idModule"
                label="Modulos"
                variant="outlined"
                density="compact"
                :items="moduleItems"
                item-title="descripcion"
                item-value="id"
                :rules="[Rules.required]"
            ></v-select>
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
import {MenusService} from "../../services/MenusService";
import {Menu} from "../../classes/Menus";
import type {VForm} from "vuetify/components";
import Rules from "@/utils/Rules";
import {ModulesService} from "@/modules/Configuracion/services/ModulesService.ts";

const emits = defineEmits(["menuChange"]);
const props = defineProps({
  idMenu: {
    type: [Number, null],
    required: true,
  },
  idMenuPadre: {
    type: [Number, null],
    required: true,
  },
});

const menusService = new MenusService();
const modulesService = new ModulesService();


const menu = ref<Menu>(new Menu());
const menuForm = ref<VForm | null>(null);
const moduleItems = ref([]);
const idModule = ref();
const idMenuDepende = ref(false);

onMounted(() => {
  findAllModules();
  findMenuById();
});

function findAllModules() {
  modulesService.findAll().then((response) => {
    moduleItems.value = response.data.data;
  });
}

function findMenuById() {
  const id = props.idMenu != null ? props.idMenu : props.idMenuPadre;
  if (id) {
    menusService.findById(id).then((response) => {
      idModule.value = response.data.data.idModule.id;
      idMenuDepende.value =
          response.data.data.idMenuDepende == null ? false : true;

      if (props.idMenu != null) {
        menu.value = response.data.data;
      } else {
        menu.value.ruta = response.data.data.ruta + "/";
        menu.value.idMenuDepende = {id: props.idMenuPadre} as any;
      }
    });
  }
}

async function saveOrUpdate() {
  const validate = await menuForm.value?.validate();
  if (validate?.valid) {
    menu.value.idModule = {id: idModule.value} as any;
    menusService.saveOrUpdate(menu.value).then(() => {
      emits("menuChange");
    });
  }
}
</script>