<template>
  <section class="min-h-[80vh] bg-white px-6 pb-24 pt-44 text-brand-blue-900">
    <div class="mx-auto w-full max-w-md text-center">
      <span class="mx-auto block h-1 w-12 rounded-full bg-brand-blue-500" aria-hidden="true" />

      <h1 class="mt-6 text-3xl font-extrabold uppercase tracking-tight text-brand-blue-500 md:text-4xl">Inicio de sesión</h1>
      <p class="mt-4 text-sm leading-relaxed text-brand-blue-900/70 md:text-base">
        Entre con su correo o con su cuenta de Google.
      </p>

      <button
        type="button"
        class="mt-12 flex w-full items-center justify-center gap-3 rounded-full border border-brand-blue-900/15 bg-white px-6 py-3.5 font-semibold text-brand-blue-900/60 shadow-sm transition hover:shadow-md"
        @click="avisar"
      >
        <svg class="h-5 w-5 opacity-60" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 36 26.7 37 24 37c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
        Continuar con Google
      </button>

      <p v-if="mostrarAviso" class="mt-3 text-xs font-semibold text-brand-blue-500" role="status">
        Esta función está en construcción.
      </p>

      <div class="my-8 flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-brand-blue-900/50" aria-hidden="true">
        <span class="h-px flex-1 bg-brand-blue-900/15" />
        o
        <span class="h-px flex-1 bg-brand-blue-900/15" />
      </div>

      <form class="space-y-6 text-left" novalidate @submit.prevent="avisar">
        <div>
          <label for="correo" class="block text-xs font-bold uppercase tracking-wider text-brand-blue-900/60">Correo electrónico</label>
          <input
            id="correo"
            v-model="correo"
            type="email"
            name="correo"
            autocomplete="email"
            class="mt-2 w-full rounded-xl border border-transparent bg-[#f4f4f4] px-4 py-3 text-base text-brand-blue-900 placeholder:text-brand-blue-900/40 outline-none transition focus:border-brand-blue-500 focus:bg-white focus:ring-4 focus:ring-brand-blue-500/15"
          />
        </div>

        <div>
          <label for="contrasena" class="block text-xs font-bold uppercase tracking-wider text-brand-blue-900/60">Contraseña</label>
          <input
            id="contrasena"
            v-model="contrasena"
            type="password"
            name="contrasena"
            autocomplete="current-password"
            class="mt-2 w-full rounded-xl border border-transparent bg-[#f4f4f4] px-4 py-3 text-base text-brand-blue-900 placeholder:text-brand-blue-900/40 outline-none transition focus:border-brand-blue-500 focus:bg-white focus:ring-4 focus:ring-brand-blue-500/15"
          />
        </div>

        <button
          type="submit"
          class="mt-4 w-full rounded-full bg-brand-orange-500 px-10 py-3.5 font-semibold text-white shadow-md transition hover:bg-brand-orange-600"
        >
          Iniciar sesión
        </button>
      </form>

      <p class="mt-10 text-sm text-brand-blue-900/70">
        ¿No tiene cuenta?
        <button type="button" class="font-semibold text-brand-blue-500 underline underline-offset-4 transition hover:text-brand-blue-700" @click="avisar">
          Regístrese
        </button>
      </p>

      <NuxtLink to="/" class="mt-6 inline-block text-sm font-semibold text-brand-blue-900/60 underline underline-offset-4 transition hover:text-brand-blue-700">
        Volver al inicio
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
useHead({
  title: 'Inicio de sesión | Agencia de Aduanas SIACO S.A.S.',
  meta: [
    { name: 'robots', content: 'noindex' },
  ],
})

const correo = ref('')
const contrasena = ref('')
const mostrarAviso = ref(false)

// Todas las acciones de acceso muestran el aviso: el inicio de sesión aún no está conectado
const avisar = () => {
  mostrarAviso.value = true
}
</script>
