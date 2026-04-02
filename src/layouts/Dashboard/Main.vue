<template>
  <v-main>
    <v-container fluid>
      <router-view/>
      <Floating/>
    </v-container>
  </v-main>
</template>

<script lang="ts" setup>
import Floating from "@/layouts/Dashboard/Floating.vue";
import {storeApp} from "@/stores/app.ts";

const appStore = storeApp();
</script>