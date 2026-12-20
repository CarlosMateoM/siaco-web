<template>
  <div class="min-h-screen bg-white text-brand-blue-900">
    <header
      class="fixed inset-x-0 z-50 mx-auto w-[calc(100%-2rem)] max-w-7xl rounded-2xl bg-white ring-1 ring-brand-blue-100 transition-all duration-300"
      :class="scrolled ? 'top-2 shadow-lg shadow-brand-blue-900/15' : 'top-4 shadow-md shadow-brand-blue-900/10'"
    >
      <div
        class="flex items-center justify-between px-6 transition-all duration-300"
        :class="scrolled ? 'h-16' : 'h-20'"
      >
        <NuxtLink to="/" class="flex items-center" aria-label="Inicio SIACO">
          <img
            src="/images/siaco-logo.png"
            alt="Logo SIACO"
            class="h-14 w-auto md:h-16"
          />
        </NuxtLink>

        <!-- Menú de escritorio -->
        <nav class="hidden items-center gap-8 text-sm font-semibold lg:flex" aria-label="Principal">
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="relative py-1 transition-colors after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-center after:rounded-full after:bg-brand-orange-500 after:transition-transform after:duration-300 hover:text-brand-blue-900 hover:after:scale-x-100"
            :class="estaActivo(link) ? 'text-brand-blue-900 after:scale-x-100' : 'text-brand-blue-500 after:scale-x-0'"
          >
            <span class="inline-flex items-center gap-1">
              {{ link.label }}
            </span>
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-3">
          <NuxtLink
            to="/login"
            class="hidden rounded-full bg-brand-blue-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-700 sm:inline-block"
          >
            Inicio de sesión
          </NuxtLink>

          <!-- Botón menú móvil -->
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-md text-brand-blue-500 lg:hidden"
            :aria-expanded="menuOpen"
            aria-controls="menu-movil"
            aria-label="Abrir menú"
            @click="menuOpen = !menuOpen"
          >
            <svg v-if="!menuOpen" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" d="M6 6l12 12M6 18L18 6" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Menú móvil -->
      <nav
        v-if="menuOpen"
        id="menu-movil"
        class="rounded-b-2xl border-t border-brand-blue-100 px-6 py-4 lg:hidden"
        aria-label="Principal móvil"
      >
        <ul class="flex flex-col gap-4 text-base font-semibold">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="block"
              :class="estaActivo(link) ? 'text-brand-blue-900' : 'text-brand-blue-500'"
              @click="menuOpen = false"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/login"
              class="inline-block rounded-full bg-brand-blue-500 px-5 py-2.5 text-white"
              @click="menuOpen = false"
            >
              Inicio de sesión
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </header>

    <main>
      <slot />
    </main>

    <SiacoFooter />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const menuOpen = ref(false)
const scrolled = ref(false)
// Sección de la portada que está en el centro de la pantalla ('inicio' al principio)
const seccionActiva = ref<string | null>('inicio')

// Secciones de la portada en orden. 'clave' es el enlace del menú que se marca (null = sin enlace)
const seccionesPortada = [
  { id: 'siaco-informa', clave: null },
  { id: 'servicios', clave: 'servicios' },
  { id: 'autorizaciones', clave: null },
  { id: 'sucursales', clave: 'sucursales' },
  { id: 'contacto', clave: 'contacto' },
]

const actualizarSeccion = () => {
  if (route.path !== '/') return
  const umbral = window.innerHeight * 0.4
  let activa: string | null = 'inicio'
  for (const { id, clave } of seccionesPortada) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= umbral) activa = clave
  }
  seccionActiva.value = activa
}

const onScroll = () => {
  scrolled.value = window.scrollY > 24
  actualizarSeccion()
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const links = [
  { label: 'Inicio', to: '/', clave: 'inicio' },
  { label: 'Servicios', to: '/#servicios', clave: 'servicios' },
  { label: 'Nosotros', to: '/#sucursales', clave: 'sucursales' },
  { label: 'Contacto', to: '/#contacto', clave: 'contacto' },
  { label: 'Talento Humano', to: '/talento-humano', clave: null },
]

const estaActivo = (link: (typeof links)[number]) => {
  if (link.to === '/talento-humano') return route.path === link.to
  return route.path === '/' && seccionActiva.value === link.clave
}

// Cierra el menú móvil al cambiar de página y recalcula la sección activa
watch(() => route.path, async () => {
  menuOpen.value = false
  await nextTick()
  actualizarSeccion()
})
</script>
