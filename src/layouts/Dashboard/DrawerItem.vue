<template>
  <v-list-item
      v-if="!item.children || item.children.length === 0"
      :prepend-icon="item.icon"
      :title="item.title"
      :to="item.ruta"
  ></v-list-item>
  <v-list-group v-else no-action>
    <template #activator="{ props }">
      <v-list-item
          v-bind="props"
          :prepend-icon="item.icon"
          :title="item.title"
          append-icon="mdi-chevron-down"
      ></v-list-item>
    </template>
    <template v-for="subItem in item.children" :key="subItem.id">
      <menu-item :item="subItem"/>
    </template>
  </v-list-group>
</template>

<script lang="ts" setup>
import MenuItem from "@/layouts/Dashboard/DrawerItem.vue";

defineProps({
  item: {
    type: Object,
    required: true,
  },
});
</script>