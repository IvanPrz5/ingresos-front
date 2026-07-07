<template>
  <v-card
    class="concept-card"
    elevation="8"
  >
    <!-- HEADER -->
    <div class="header px-6 py-3">
      <div>
        <div class="text-h5 font-weight-bold">
          Agregar concepto
        </div>
        <div class="text-body-2 text-medium-emphasis mt-1">
          Completa la información del concepto de facturación
        </div>
      </div>
      <v-btn
        icon
        variant="text"
        density="comfortable"
        @click="closeConceptoFacturaDialog()"
      >
        <v-icon>mdi-close</v-icon>
      </v-btn>
    </div>
    <v-divider/>
    <!-- BODY -->
    <v-card-text class="pa-5">
      <v-form>
        <!-- DESCRIPCION -->
        <v-row no-gutters>
          <v-col cols="12" class="px-1">
            <div class="input-label">
              Descripción
            </div>
            <v-textarea
              placeholder="Describe el concepto..."
              variant="outlined"
              maxLength="1000"
              counter="1000"
              rounded="lg"
              auto-grow
              rows="4"
              hide-details
              flat
              :rules="[Rules.required]"
            />
          </v-col>
          <v-col cols="12" lg="7" class="mt-2 px-1">
            <div class="input-label">
              Producto o servicio
            </div>
            <div class="d-flex">
              <v-autocomplete
                v-model="conceptoFactura.idClaveProdServ"
                variant="outlined"
                density="compact"
                rounded="lg"
                hide-details
                flat
                :items="claveProdServItems"
                :item-title="(item) => `${item.clave} - ${item.descripcion}`"
                :rules="[Rules.required]"
                @keydown.enter="findByClaveProdServByClave()"
                return-object
              />
              <!--              <v-btn-->
              <!--                class="ml-2"-->
              <!--                color="primary"-->
              <!--              >-->
              <!--                <v-icon>-->
              <!--                  mdi-magnify-->
              <!--                </v-icon>-->
              <!--                <v-tooltip activator="parent" location="bottom">-->
              <!--                  Busqueda avanzada-->
              <!--                </v-tooltip>-->
              <!--              </v-btn>-->
            </div>
          </v-col>
          <v-col cols="12" lg="5" class="mt-2 px-1">
            <div class="input-label">
              Clave unidad
            </div>
            <v-autocomplete
              v-model="conceptoFactura.idClaveUnidad"
              variant="outlined"
              density="compact"
              rounded="lg"
              hide-details
              flat
              :items="claveUnidadItems"
              :item-title="(item) => `${item.clave} - ${item.descripcion}`"
              :rules="[Rules.required]"
              @keydown.enter="findClaveUnidadByClave()"
              return-object
            />
          </v-col>
          <v-col cols="12" lg="3" class="mt-2 px-1">
            <div class="input-label">
              Cantidad
            </div>
            <v-text-field
              :model-value="cantidad"
              @update:model-value="cantidad = MoneyUtils.formatTwoDecimals(Number($event))"
              variant="outlined"
              density="compact"
              type="number"
              rounded="lg"
              hide-details
              flat
              :rules="[Rules.number, Rules.required]"
            />
          </v-col>
          <v-col cols="12" lg="3" class="mt-2 px-1">
            <div class="input-label">
              Valor unitario
            </div>
            <v-text-field
              :model-value="valorUnitario"
              @update:model-value="valorUnitario = MoneyUtils.formatTwoDecimals(Number($event))"
              variant="outlined"
              density="compact"
              type="number"
              rounded="lg"
              hide-details
              prefix="$"
              flat
              :rules="[Rules.number, Rules.required]"
            />
          </v-col>
          <v-col cols="12" lg="3" class="mt-2 px-1">
            <div class="input-label">
              Descuento
            </div>
            <v-text-field
              :model-value="descuento"
              @update:model-value="descuento = MoneyUtils.formatTwoDecimals(Number($event))"
              variant="outlined"
              density="compact"
              type="number"
              rounded="lg"
              hide-details
              prefix="$"
              flat
              :rules="[Rules.number]"
            />
          </v-col>
          <v-col cols="12" lg="3" class="mt-2 px-1">
            <div class="input-label">
              Importe Total
            </div>
            <div class="total-input-wrapper">
              <div class="currency-symbol">
                $
              </div>
              <v-text-field
                v-model="importe"
                class="total-input"
                variant="plain"
                type="number"
                hide-details
                :rules="[Rules.number, Rules.required]"
              />
            </div>
          </v-col>
          <v-col cols="12" class="mt-2 px-1">
            <div class="input-label">
              Objeto impuesto
            </div>
            <v-autocomplete
              variant="outlined"
              density="compact"
              :items="objetoImpuestoItems"
              :item-title="(item) => `${item.clave} - ${item.descripcion}`"
              rounded="lg"
              hide-details
              :rules="[Rules.required]"
              return-object
            />
          </v-col>
        </v-row>
      </v-form>
    </v-card-text>
    <v-divider/>
    <div class="footer px-6 py-4">
      <v-btn
        variant="text"
        color="grey-darken-1"
      >
        Guardar como precargado
      </v-btn>
      <v-spacer/>
      <v-btn
        color="primary"
        rounded="lg"
        elevation="0"
      >
        Añadir concepto
      </v-btn>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import {computed, onMounted, ref} from "vue";
import {ObjetoImpuestoService} from "@/modules/Facturacion/services/ObjetoImpuestoService.ts";
import type {CatalogoBase} from "@/modules/Facturacion/classes/CatalogoBase.ts";
import Rules from "@/utils/Rules.ts";
import {MoneyUtils} from "@/utils/MoneyUtils.ts";
import {ConceptoFactura} from "@/modules/Facturacion/classes/ConceptoFactura.ts";
import {ClaveUnidadService} from "@/modules/Facturacion/services/ClaveUnidadService.ts";
import {ClaveProdServService} from "@/modules/Facturacion/services/ClaveProdServService.ts";
import type {ClaveProdServ} from "@/modules/Facturacion/classes/ClaveProdServ.ts";
import type {ClaveUnidad} from "@/modules/Facturacion/classes/ClaveUnidad.ts";

const emits = defineEmits(['closeConceptoFacturaDialog']);

const claveUnidadService = new ClaveUnidadService();
const claveProdServService = new ClaveProdServService();
const objetoImpuestoService = new ObjetoImpuestoService();

const conceptoFactura = ref<ConceptoFactura>(new ConceptoFactura());
const claveProdServItems = ref<ClaveProdServ[]>([]);
const claveUnidadItems = ref<ClaveUnidad[]>([]);
const objetoImpuestoItems = ref<CatalogoBase[]>([]);
const cantidad = ref<number>();
const valorUnitario = ref<number>()
const descuento = ref<number>(0.00);

onMounted(() => {
  findAllObjetoImpuesto();
})

function findAllObjetoImpuesto() {
  objetoImpuestoService.findAll()
    .then((response) => {
      objetoImpuestoItems.value = response.data.data;
    })
}

function findByClaveProdServByClave() {
  claveProdServService.findByClave('50307030')
    .then((response) => {
      if (response.data.success) {
        conceptoFactura.value.idClaveProdServ = response.data.data;
        claveProdServItems.value = [response.data.data];
      }
    })
}

function findClaveUnidadByClave() {
  claveUnidadService.findByClave('ACT')
    .then((response) => {
      if (response.data.success) {
        if (response.data.data.length === 1) {
          conceptoFactura.value.idClaveUnidad = response.data.data;
          claveUnidadItems.value = [response.data.data];
        } else if (response.data.length > 1) {

        }
      }
    })
}

function closeConceptoFacturaDialog() {
  emits('closeConceptoFacturaDialog')
}

const importe = computed(() => {
  if (cantidad.value && valorUnitario.value) {
    return Number((cantidad.value * valorUnitario.value) - descuento.value).toFixed(2);
  }
});
</script>

<style scoped>
@import "ConceptoFacturaForm.scss";
</style>
