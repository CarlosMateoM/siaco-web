<template>
  <section
    ref="seccion"
    class="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-[#f4f4f4] px-6 pb-32 pt-20 text-brand-blue-900 md:pb-44 md:pt-28"
  >
    <!-- Video de fondo (se carga cuando la sección está por entrar en pantalla) -->
    <video
      v-if="enVista"
      class="absolute inset-0 -z-20 h-full w-full object-cover"
      autoplay
      muted
      loop
      playsinline
      aria-hidden="true"
    >
      <source src="/images/negotation-final.mp4" type="video/mp4" />
    </video>

    <!-- Capa clara a la izquierda para que el texto se lea sobre el video -->
    <div
      class="absolute inset-0 -z-10 bg-linear-to-r from-[#f4f4f4] via-[#f4f4f4]/90 to-[#f4f4f4]/20"
      aria-hidden="true"
    />

    <div class="mx-auto w-full max-w-6xl">
      <div class="max-w-2xl">
        <h2 v-reveal class="text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-blue-900 md:text-5xl xl:text-6xl">
          Optimice Su Comercio Exterior
        </h2>

        <p v-reveal="150" class="mt-12 max-w-xl text-base leading-relaxed text-brand-blue-900/85 md:text-lg">
          <span class="font-bold text-brand-blue-900">Transformamos su experiencia en comercio exterior</span>
          a través de un sistema de gestión integral que garantiza operaciones ágiles y seguras.
          Nuestro compromiso es hacer de su proceso de importación y exportación una tarea sencilla y eficiente.
        </p>

        <!-- Cifras -->
        <dl v-reveal="200" class="mt-14 grid max-w-lg grid-cols-3 divide-x divide-brand-blue-900/15 border-y border-brand-blue-900/15 py-8">
          <div v-for="cifra in cifras" :key="cifra.etiqueta" class="px-5 first:pl-0 last:pr-0">
            <dt class="sr-only">{{ cifra.etiqueta }}</dt>
            <dd class="text-3xl font-extrabold tracking-tight text-brand-blue-500 md:text-4xl">{{ cifra.valor }}</dd>
            <dd class="mt-2 text-xs font-semibold uppercase tracking-wider text-brand-blue-900/70">{{ cifra.etiqueta }}</dd>
          </div>
        </dl>

        <div v-reveal="250" class="mt-14">
          <NuxtLink
            to="/#contacto"
            class="inline-flex items-center gap-2 rounded-full bg-brand-orange-500 px-9 py-4 text-base font-semibold text-white shadow-lg shadow-brand-orange-900/20 transition-colors hover:bg-brand-orange-600"
          >
            Pedir servicio
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const cifras = [
  { valor: '+600', etiqueta: 'Colaboradores a nivel nacional' },
  { valor: '+500', etiqueta: 'Clientes activos' },
  { valor: '+40', etiqueta: 'Años de experiencia' },
]

const seccion = ref<HTMLElement | null>(null)
const enVista = ref(false)
let observador: IntersectionObserver | null = null

onMounted(() => {
  if (!seccion.value) return
  observador = new IntersectionObserver(([entrada]) => {
    if (entrada?.isIntersecting) {
      enVista.value = true
      observador?.disconnect()
    }
  }, { rootMargin: '200px' })
  observador.observe(seccion.value)
})

onBeforeUnmount(() => observador?.disconnect())
</script>
