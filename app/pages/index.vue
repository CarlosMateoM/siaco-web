<template>
  <div>
  <section class="relative isolate flex min-h-[85vh] flex-col overflow-hidden bg-brand-blue-950 px-6 text-white">
    <!-- Video de fondo -->
    <video
      v-parallax="0.2"
      class="absolute inset-x-0 -top-[10%] -z-20 h-[120%] w-full object-cover"
      autoplay
      muted
      loop
      playsinline
      preload="auto"
      aria-hidden="true"
    >
      <source src="/images/video-main-section.mp4" type="video/mp4" />
    </video>

    <!-- Capa de color de marca para legibilidad -->
    <div class="absolute inset-0 -z-10 bg-linear-to-r from-brand-blue-950/95 via-brand-blue-900/75 to-brand-blue-900/30" />
    <div class="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-brand-blue-950/80 to-transparent" />

    <div class="fade-up mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center pb-10 pt-32">
      <div>
        <h1 class="text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl xl:text-6xl xl:whitespace-nowrap">
          Agencia de Aduanas
          <span class="text-brand-orange-500">SIACO S.A.S.</span>
        </h1>

        <p class="mt-8 max-w-xl text-base leading-relaxed text-brand-blue-100 md:text-lg">
          Gestionamos tus operaciones de comercio exterior con respaldo, trazabilidad y cumplimiento normativo.
        </p>

        <div class="mt-10 flex flex-wrap gap-4">
          <NuxtLink
            to="/#contacto"
            class="inline-flex items-center gap-2 rounded-full bg-brand-orange-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-orange-900/30 transition-colors hover:bg-brand-orange-600"
          >
            Contáctanos
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </NuxtLink>

          <NuxtLink
            to="/#servicios"
            class="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
          >
            Nuestros servicios
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </NuxtLink>
        </div>

        <!-- Tarjetas de datos clave -->
        <div class="fade-up-delay mt-36 hidden gap-4 md:grid md:grid-cols-3">
      <div
        v-for="card in cards"
        :key="card.label"
        class="flex items-center gap-4"
      >
        <div class="flex h-12 w-12 shrink-0 items-center justify-center">
          <svg class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" :d="card.icon" />
          </svg>
        </div>
        <div>
          <p class="text-xs font-semibold uppercase tracking-wider text-brand-blue-200">{{ card.label }}</p>
          <p class="text-2xl font-bold">{{ card.value }}</p>
        </div>
      </div>
    </div>
      </div>
    </div>
  </section>

  <SiacoInforma />
  <SiacoServicios />
  <SiacoAutorizaciones />
  <SiacoCta />
  <SiacoSucursales />
  <SiacoContacto />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Agencia de Aduanas SIACO S.A.S. | Nivel 1',
  meta: [
    { name: 'description', content: 'Agencia de Aduanas SIACO S.A.S. Nivel 1, código 0413, NIT 800251957-1.' },
  ],
})

// Animación de entrada suave (se desactiva si el usuario prefiere menos movimiento)
const cardsStyle = `
  .fade-up { animation: fadeUp 0.9s ease-out both; }
  .fade-up-delay { animation: fadeUp 0.9s 0.25s ease-out both; }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to { opacity: 1; transform: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    .fade-up, .fade-up-delay { animation: none; }
  }
`
useHead({ style: [{ children: cardsStyle }] })

const cards = [
  {
    label: 'Nivel',
    value: 'Nivel 1',
    icon: 'M9 12.75L11.25 15 15 9.75M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z',
  },
  {
    label: 'Código',
    value: '0413',
    icon: 'M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75',
  },
  {
    label: 'NIT',
    value: '800251957-1',
    icon: 'M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z',
  },
]
</script>
