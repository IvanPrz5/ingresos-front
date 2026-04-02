<template>
  <div class="login-wrapper">
    <!-- Fondo con ondas SVG -->
    <svg class="waves-bg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900"
         preserveAspectRatio="xMidYMid slice">
      <rect width="1440" height="900" fill="#bfdbfe"/>
      <path d="M0,300 C200,400 400,150 600,280 C800,410 1000,180 1200,300 C1350,390 1400,320 1440,300 L1440,0 L0,0 Z"
            fill="#dbeafe" opacity="0.75"/>
      <path d="M0,500 C180,420 360,560 540,480 C720,400 900,550 1080,470 C1260,390 1380,460 1440,440 L1440,900 L0,900 Z"
            fill="#93c5fd" opacity="0.55"/>
      <path
          d="M0,650 C200,580 400,700 600,630 C800,560 1000,680 1200,610 C1350,555 1400,610 1440,600 L1440,900 L0,900 Z"
          fill="#60a5fa" opacity="0.50"/>
    </svg>

    <!-- Tarjeta de login -->
    <v-card class="login-card bg-white" elevation="4">
      <v-card-text class="pa-10">
        <div class="mb-6">
          <div class="login-title">Iniciar Sesión</div>
          <div class="text-body-2 text-grey mt-1">Por favor ingresa tus credenciales</div>
        </div>

        <v-form ref="loginForm" fast-fail @submit.prevent>
          <!-- Email -->
          <v-text-field
              v-model="usuario.email"
              :rules="[Rules.required]"
              density="compact"
              placeholder="Email"
              prepend-inner-icon="mdi-email-outline"
              variant="outlined"
          />

          <!-- Contraseña -->
          <v-text-field
              v-model="usuario.password"
              :rules="[Rules.required]"
              :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
              :type="visible ? 'text' : 'password'"
              density="compact"
              placeholder="Password"
              prepend-inner-icon="mdi-lock-outline"
              variant="outlined"
              @click:append-inner="visible = !visible"
              @keyup.enter="login"
          />

          <!-- Remember me + Reset password -->
          <div class="d-flex align-center justify-space-between mb-3">
            <v-checkbox
                v-model="rememberMe"
                label="Recuerdame"
                color="#2563eb"
                density="compact"
                hide-details
                class="remember-checkbox"
            />
            <a class="reset-link text-body-2" href="#">Olvide mi contraseña</a>
          </div>

          <!-- Botón -->
          <v-btn
              block
              size="large"
              color="primary"
              @click="login"
          >
            Log In
          </v-btn>
        </v-form>
      </v-card-text>
    </v-card>
  </div>
</template>

<script lang="ts" setup>
import {ref} from "vue";
import {Usuarios} from "@/modules/Configuracion/classes/Usuarios";
import Rules from "@/utils/Rules";
import {storeApp} from "@/stores/app";
import {useRouter} from "vue-router";
import {AuthService} from "@/services/AuthService";
import type {Roles} from "@/modules/Configuracion/classes/Roles";
import {useFeedbackStore} from "@/stores/feedback";
import {ModulesService} from "@/modules/Configuracion/services/ModulesService.ts";

const authService = new AuthService();
const modulesService = new ModulesService();

const appStore = storeApp();
const router = useRouter();
const feedbackStore = useFeedbackStore();
const usuario = ref<Usuarios>(new Usuarios());
const loginForm: any = ref(null);
const visible = ref(false);
const rememberMe = ref(false);

function login() {
  authService
      .login(usuario.value)
      .then((response) => {
        localStorage.setItem("token", response.data.data.token);
        appStore.setUsuarioState(response.data.data.usuario);
        localStorage.setItem(
            "usuario",
            JSON.stringify(response.data.data.usuario)
        );

        isAuthorizathed(response.data.data.usuario.id);

        if (findRoleAuthorizated(response.data.data.usuario.role)) {
          router.push({path: "/home"});
        } else {
          findFirstByOrderByIdAsc();
        }
      })
      .catch((e) => {
        console.log("Fatal " + e);
      });
}

function isAuthorizathed(id: number) {
  authService.isAuthorizated(id).then((response) => {
    localStorage.setItem("Autorizado", response.data.data.Autorizado);
  });
}

function findRoleAuthorizated(rolesArray: Roles[]) {
  return rolesArray.some((rol) => rol.descripcion === "ROLE_DEV");
}

function findFirstByOrderByIdAsc() {
  modulesService.findFirstByOrderByIdAsc().then((response) => {
    feedbackStore.showLoader();
    localStorage.setItem("module", JSON.stringify(response.data.data));
    appStore.setModuleState(response.data);
    setTimeout(() => {
      window.location.href = "/ingresos/data-sources";
    }, 1500);
  });
}
</script>

<style scoped>
@import "@/pages/Auth/Login.scss";
</style>
