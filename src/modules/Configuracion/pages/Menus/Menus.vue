<template>
  <v-card>
    <v-card-title class="pt-4 d-flex justify-center align-center" flat>
      Panel de Menús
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
        <v-icon>mdi-plus</v-icon>
      </v-btn>
    </v-card-title>
    <v-divider></v-divider>
    <v-card-text>
      <v-treeview :items="items" density="compact" item-value="id" fluid>
        <template v-slot:append="{ item }">
          <v-checkbox-btn
              v-if="menusUsuario"
              hide-details
              :model-value="isMenuSelected(item)"
              @update:model-value="(isChecked) => toggleMenu(item, isChecked)"
          ></v-checkbox-btn>

          <v-menu v-else>
            <!-- eslint-disable-next-line vue/no-template-shadow -->
            <template v-slot:activator="{ props }">
              <v-btn
                  size="small"
                  variant="text"
                  color="primary"
                  v-bind="props"
              >
                <v-icon>mdi-dots-vertical</v-icon>
              </v-btn>
            </template>
            <v-list density="compact" nav>
              <v-list-item class="cursor-pointer" @click="editar(item)">
                <template v-slot:prepend>
                  <v-icon size="small">mdi-pencil</v-icon>
                </template>
                <v-list-item-title>Editar</v-list-item-title>
              </v-list-item>
              <v-list-item class="cursor-pointer" @click="nuevoSubMenu(item)">
                <template v-slot:prepend>
                  <v-icon>mdi-plus</v-icon>
                </template>
                <v-list-item-title>Nuevo Sub Menú</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-treeview>
    </v-card-text>
  </v-card>
  <v-dialog v-model="menuFormDialog" width="500">
    <MenuForm
        :id-menu="idMenu"
        :id-menu-padre="idMenuPadre"
        @menu-change="close()"
    ></MenuForm>
  </v-dialog>
</template>

<script lang="ts" setup>
import {onMounted, ref} from "vue";
import {MenusService} from "../../services/MenusService";
import {RolesMenusService} from "../../services/RolesMenusService";
import MenuForm from "@/modules/Configuracion/components/Menus/MenuForm.vue";

const props = defineProps({
  menusUsuario: {
    type: [Boolean],
    required: true,
  },
  idRol: {
    type: [Number, null],
    required: true,
  },
});

const menuService = new MenusService();
const rolesMenusService = new RolesMenusService();

const search = ref("");
const items: any = ref([]);
const menusSeleccionados: any = ref([]);
const menuFormDialog = ref(false);
const idMenu = ref(null);
const idMenuPadre = ref(null);

onMounted(() => {
  findAllMenusOrSubMenus();
});

function findAllMenusOrSubMenus() {
  menuService.findAllMenus().then((response) => {
    items.value = response.data.data;
    findMenusByRole();
  });
}

function findMenusByRole() {
  if (props.idRol) {
    menuService.findMenusByRole(props.idRol).then((response) => {
      menusSeleccionados.value = response.data.data;
    });
  }
}

const isMenuSelected = (
    role: any,
    menuItems: any[] = menusSeleccionados.value,
): boolean => {
  return menuItems.some((selected: any) => {
    if (selected.id === role.id) {
      return true;
    }

    if (!selected.status) {
      return false;
    }

    if (selected.children && selected.children.length > 0) {
      return isMenuSelected(role, selected.children);
    }
    return false;
  });
};

const toggleMenu = (
    menu: any,
    isChecked: boolean,
    menuItems: any[] = menusSeleccionados.value,
) => {
  const index = menuItems.findIndex((selected: any) => selected.id === menu.id);

  if (isChecked) {
    if (index === -1) {
      if (props.idRol) {
        const save = asignaMenuInRol(menu);
        save?.then(() => {
          //menusSeleccionados.value.push(menu);
          findAllMenusOrSubMenus();
        });
      }
    }
  } else {
    if (index !== -1) {
      if (props.idRol) {
        //rolesMenusService.quitarMenuToRol(menu.id, props.idRol).then(() => {});
        const deleteMenu = quitarMenuToRol(menu);
        deleteMenu?.then(() => {
          findAllMenusOrSubMenus();
        });
      }
    } else {
      menuItems.forEach((selected: any) => {
        if (selected.submenus && selected.submenus.length > 0) {
          toggleMenu(menu, isChecked, selected.submenus);
        }
      });
    }
  }
};

function asignaMenuInRol(menu: any) {
  if (props.idRol) {
    return rolesMenusService.asignaMenuInRol(menu.id, props.idRol);
  }
}

function quitarMenuToRol(menu: any) {
  if (props.idRol) {
    return rolesMenusService.quitarMenuToRol(menu.id, props.idRol);
  }
}

function open() {
  idMenu.value = null;
  idMenuPadre.value = null;
  menuFormDialog.value = true;
}

function editar(item: any) {
  idMenu.value = item.id;
  idMenuPadre.value = null;
  menuFormDialog.value = true;
}

function nuevoSubMenu(item: any) {
  idMenuPadre.value = item.id;
  idMenu.value = null;
  menuFormDialog.value = true;
}

function close() {
  menuFormDialog.value = false;
  findAllMenusOrSubMenus();
}
</script>