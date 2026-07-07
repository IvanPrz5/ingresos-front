<template>
  <v-card class="concept-card" elevation="8">
    <div class="header px-6 py-3">
      <div>
        <div class="text-h5 font-weight-bold">
          Enviar email
        </div>
        <div class="text-body-medium text-medium-emphasis mt-1">
          Completa los datos del email
        </div>
      </div>
      <v-btn
        icon
        variant="text"
        density="comfortable"
        @click="closeEmailFormDialog()"
      >
        <v-icon>mdi-close</v-icon>
      </v-btn>
    </div>
    <v-divider></v-divider>
    <v-card-text class="pa-5">
      <v-form>
        <v-row no-gutters>
          <v-col cols="12">
            <div class="input-label">
              Para:
            </div>
            <div class="d-flex align-center">
              <v-autocomplete
                variant="outlined"
                density="compact"
                rounded="lg"
                hide-details
                flat
                :rules="[Rules.required]"
              >
              </v-autocomplete>
              <v-btn class="ml-1" color="primary" @click="openAgregarEmailDialog()">
                <v-icon>
                  mdi-plus
                </v-icon>
              </v-btn>
            </div>
          </v-col>
          <v-col cols="12" class="mt-2">
            <div class="input-label">
              Asunto:
            </div>
            <v-text-field
              variant="outlined"
              rounded="lg"
              density="compact"
              hide-details
              flat
              :rules="[Rules.required]"
            ></v-text-field>
          </v-col>
          <v-col cols="12" class="mt-2">
            <div class="input-label">Descripción:</div>
            <v-textarea
              placeholder="Ingresa la descripción"
              variant="outlined"
              rounded="lg"
              auto-grow
              rows="3"
              hide-details
              flat
              :rules="[Rules.required]"
            ></v-textarea>
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
    <v-divider></v-divider>
    <div class="footer px-6 py-3">
      <v-spacer></v-spacer>
      <v-btn
        color="primary"
        rounded="lg"
        elevation="0"
      >
        Enviar email
      </v-btn>
    </div>
  </v-card>
  <v-dialog v-model="agregarEmailDialog" width="450">
    <v-card>
      <v-card-title class="d-flex align-center">
        Agregar Email
        <v-spacer></v-spacer>
        <v-btn
          icon
          variant="text"
          density="comfortable"
          @click="closeAgregarEmailDialog()"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text>
        <v-form>
          <v-row no-gutters>
            <v-col cols="12">
              <div class="input-label">
                Email:
              </div>
              <v-text-field
                variant="outlined"
                density="compact"
                rounded="lg"
              ></v-text-field>
            </v-col>
            <v-divider></v-divider>
            <v-col class="d-flex justify-end mt-3">
              <v-btn color="primary">
                Guardar
              </v-btn>
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import Rules from "@/utils/Rules.ts";
import {ref} from "vue";

const emits = defineEmits(['closeEmailFormDialog']);

const agregarEmailDialog = ref(false);

function openAgregarEmailDialog() {
  agregarEmailDialog.value = true;
}

function closeAgregarEmailDialog() {
  agregarEmailDialog.value = false;
}

function closeEmailFormDialog() {
  emits('closeEmailFormDialog')
}
</script>

<style scoped>
@import "EmailForm.scss";
</style>
