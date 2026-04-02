<template>
  <v-fab
      :key="fabPosition"
      :app="fabPosition === 'fixed'"
      :color="open ? '' : 'primary'"
      size="large"
      icon
      @click.stop="changeConfiguratorState(!appStore.configuratorState)"
  >
    <v-icon>mdi-palette</v-icon>
  </v-fab>
</template>

<script setup lang="ts">
import {storeApp} from "@/stores/app";
import {shallowRef} from "vue";

const appStore = storeApp();

const open = shallowRef(false);
const fabPosition = shallowRef("fixed");

const changeConfiguratorState = (state: boolean) => {
  appStore.setConfiguratorState(state);
};

</script>