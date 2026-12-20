<template>
  <section id="sucursales" class="scroll-mt-24 bg-[#f4f4f4] px-6 py-20 md:py-28">
    <div class="mx-auto max-w-6xl">
      <!-- Encabezado -->
      <header v-reveal>
        <p class="text-sm font-bold uppercase tracking-widest text-brand-blue-900/55">Sucursales</p>
        <h2 class="mt-2 text-3xl font-extrabold uppercase tracking-tight text-brand-blue-500 md:text-4xl">
          Nuestras sucursales
        </h2>
        <p class="mt-4 max-w-2xl text-sm leading-relaxed text-brand-blue-900/70 md:text-base">
          Agencia de Aduanas SIACO Nivel 1 cuenta con oficinas propias a nivel nacional en los principales puertos, aeropuertos y cruces fronterizos.
        </p>
      </header>

      <!-- Selector: todas las sucursales a la vista, sin scroll -->
      <div v-reveal class="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Elegir sucursal">
        <button
          v-for="s in sucursales"
          :key="s.id"
          type="button"
          role="tab"
          :aria-selected="activa === s.id"
          class="rounded-full px-4 py-2 text-sm font-semibold transition"
          :class="activa === s.id
            ? 'bg-brand-blue-500 text-white'
            : 'bg-white text-brand-blue-900/80 ring-1 ring-brand-blue-100 hover:ring-brand-blue-500'"
          @click="activa = s.id"
        >
          {{ s.corta }}
        </button>
      </div>

      <!-- Mapa -->
      <div v-reveal class="mt-6">
        <ClientOnly>
          <SucursalesMapa :sucursales="sucursales" :activa="activa" />
          <template #fallback>
            <div class="flex h-[460px] items-center justify-center rounded-2xl bg-white text-brand-blue-500 shadow-sm ring-1 ring-brand-blue-100">
              Cargando mapa…
            </div>
          </template>
        </ClientOnly>
      </div>

      <!-- Sucursal seleccionada, debajo del mapa -->
      <div v-if="sucursalActiva" v-reveal class="mt-6 flex items-start gap-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-blue-100">
        <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-blue-500 text-white" aria-hidden="true">
          <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
          </svg>
        </span>
        <div>
          <p class="text-xl font-extrabold text-brand-blue-900">{{ sucursalActiva.nombre }}</p>
          <p class="mt-2 text-sm leading-relaxed text-brand-blue-900/70 md:text-base">{{ sucursalActiva.direccion }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Sucursales. Las coordenadas son aproximadas.
const sucursales = [
  { id: 1, corta: 'Bogotá principal', nombre: 'SIACO Oficina Principal Bogotá', direccion: 'Ak 97 # 24C -80. Bogotá D.C., Cundinamarca', lat: 4.6097, lng: -74.0817 },
  { id: 2, corta: 'Bogotá Avianca', nombre: 'SIACO Oficina Avianca Bogotá', direccion: 'Av. Calle 26 # 106-39. Piso 4 Oficina 412 y Piso 1 Oficina 130. Bogotá D.C., Cundinamarca', lat: 4.7016, lng: -74.1469 },
  { id: 3, corta: 'Cartagena', nombre: 'SIACO Oficina Cartagena', direccion: 'Calle 28 # 27-05 Oficina 2303-2304, Edificio Seaport 3, Barrio Manga, Cartagena', lat: 10.391, lng: -75.4794 },
  { id: 4, corta: 'Buenaventura', nombre: 'SIACO Oficina Buenaventura', direccion: 'Cra. 3 # 2-13/L. 1-2-3. Buenaventura, Valle del Cauca', lat: 3.8801, lng: -77.0312 },
  { id: 5, corta: 'Medellín', nombre: 'SIACO Oficina Medellín', direccion: 'Glorieta del Aeropuerto José María Córdova, Centro Ciudad Karga Fase 1, Oficina 311. Rionegro, Antioquia', lat: 6.2442, lng: -75.5812 },
  { id: 6, corta: 'Cali', nombre: 'SIACO Oficina Cali', direccion: 'Calle 64 N # 05-B-26, Centro Empresa Menga, Cali', lat: 3.4516, lng: -76.532 },
  { id: 7, corta: 'Ipiales', nombre: 'SIACO Oficina Ipiales', direccion: 'Centro Comercial Rumichaca, Local 23. Ipiales, Nariño', lat: 0.827, lng: -77.645 },
]

const activa = ref<number>(1)

const sucursalActiva = computed(() => sucursales.find((s) => s.id === activa.value) ?? null)
</script>
