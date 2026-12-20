<template>
  <footer class="relative overflow-hidden bg-brand-blue-950 text-brand-blue-100">
    <!-- Franja de acento de marca -->
    <div class="h-1 w-full bg-linear-to-r from-brand-blue-500 via-brand-blue-300 to-brand-blue-700" aria-hidden="true" />

    <div class="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
      <!-- Marca y redes -->
      <div>
        <NuxtLink to="/" class="inline-block rounded-xl bg-white p-3 shadow-lg" aria-label="Inicio SIACO">
          <img src="/images/siaco-logo.png" alt="Logo SIACO" class="h-14 w-auto" />
        </NuxtLink>

        <p class="mt-6 max-w-xs text-sm leading-relaxed text-brand-blue-200">
          Agencia de Aduanas SIACO S.A.S., Nivel 1. Acompañamos tus operaciones de comercio exterior con respaldo y cumplimiento normativo.
        </p>

        <div class="mt-6 flex items-center gap-3">
          <a
            v-for="red in redes"
            :key="red.nombre"
            :href="red.url"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="red.nombre"
            class="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-blue-500"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path :d="red.icono" />
            </svg>
          </a>
        </div>
      </div>

      <!-- Navegación -->
      <div>
        <h3 class="text-sm font-bold uppercase tracking-widest text-white">Navegación</h3>
        <ul class="mt-5 space-y-3 text-sm">
          <li v-for="link in navegacion" :key="link.to">
            <NuxtLink :to="link.to" class="transition hover:text-brand-blue-200">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Enlaces de interés -->
      <div>
        <h3 class="text-sm font-bold uppercase tracking-widest text-white">Enlaces de interés</h3>
        <ul class="mt-5 space-y-3 text-sm">
          <li v-for="link in interes" :key="link.url">
            <a :href="link.url" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 transition hover:text-brand-blue-200">
              {{ link.label }}
              <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          </li>
        </ul>
      </div>

      <!-- Contacto -->
      <div>
        <h3 class="text-sm font-bold uppercase tracking-widest text-white">Contáctenos</h3>
        <ul class="mt-5 space-y-4 text-sm">
          <li v-for="item in contacto" :key="item.label" class="flex items-start gap-3">
            <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-blue-500 text-white">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" :d="item.icono" />
              </svg>
            </span>
            <span class="pt-1.5 leading-snug">{{ item.valor }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-brand-blue-300 md:flex-row">
        <p>© {{ anio }} Agencia de Aduanas SIACO S.A.S. Todos los derechos reservados.</p>
        <p>Código 0413 · NIT 800251957-1</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const anio = new Date().getFullYear()

const navegacion = [
  { label: 'Inicio', to: '/' },
  { label: 'Servicios', to: '/#servicios' },
  { label: 'Nosotros', to: '/#sucursales' },
  { label: 'Talento Humano', to: '/talento-humano' },
  { label: 'Contacto', to: '/#contacto' },
]

// Enlaces de interés: entidades oficiales del comercio exterior en Colombia.
const interes = [
  { label: 'DIAN', url: 'https://www.dian.gov.co' },
  { label: 'Ministerio de Comercio, Industria y Turismo', url: 'https://www.mincit.gov.co' },
  { label: 'VUCE', url: 'https://www.vuce.gov.co' },
]

// Completa estos datos con la información real de SIACO.
const contacto = [
  {
    label: 'Dirección',
    valor: siacoContacto.direccion,
    icono: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0115 0z',
  },
  {
    label: 'Teléfono',
    valor: siacoContacto.telefonos[0],
    icono: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z',
  },
  {
    label: 'Correo',
    valor: siacoContacto.correo,
    icono: 'M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75',
  },
]

// Redes sociales: reemplaza el "#" por los enlaces reales de SIACO.
const redes = [
  {
    nombre: 'Facebook',
    url: '#',
    icono: 'M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.9 3.78-3.9 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22c4.78-.75 8.44-4.91 8.44-9.93z',
  },
  {
    nombre: 'Instagram',
    url: '#',
    icono: 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.69 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.41-11.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z',
  },
  {
    nombre: 'LinkedIn',
    url: '#',
    icono: 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  },
  {
    nombre: 'YouTube',
    url: '#',
    icono: 'M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 00.5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 002.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 002.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z',
  },
]
</script>
