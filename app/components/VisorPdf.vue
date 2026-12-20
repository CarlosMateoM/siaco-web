<template>
  <!-- Visor de documentos PDF que se abre sobre la misma página.
       Se renderiza en el body para quedar por encima de la barra de navegación. -->
  <Teleport to="body">
  <Transition name="fade">
    <div
      v-if="documento"
      class="fixed inset-0 z-[60] flex items-center justify-center bg-brand-blue-950/80 p-4"
      role="dialog"
      aria-modal="true"
      :aria-label="documento.titulo"
      @click.self="cerrar"
    >
      <div class="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div class="flex items-center justify-between gap-4 border-b border-brand-blue-100 px-5 py-3">
          <p class="min-w-0 truncate font-semibold text-brand-blue-900">
            {{ documento.titulo }}<span v-if="documento.periodo"> · {{ documento.periodo }}</span>
          </p>

          <div class="flex shrink-0 items-center gap-2">
            <!-- Útiles en celulares, donde el PDF dentro de la página no siempre se muestra -->
            <a
              :href="documento.archivo"
              target="_blank"
              rel="noopener"
              class="hidden rounded-full border border-brand-blue-200 px-4 py-1.5 text-sm font-semibold text-brand-blue-500 transition hover:bg-brand-blue-50 sm:inline-block"
            >Abrir</a>
            <a
              :href="documento.archivo"
              download
              class="rounded-full bg-brand-blue-500 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-brand-blue-700"
            >Descargar</a>
            <button
              type="button"
              class="flex h-9 w-9 items-center justify-center rounded-full text-2xl leading-none text-brand-blue-500 transition hover:bg-brand-blue-50"
              aria-label="Cerrar documento"
              @click="cerrar"
            >×</button>
          </div>
        </div>

        <iframe :src="documento.archivo" :title="documento.titulo" class="h-full w-full" />
      </div>
    </div>
  </Transition>
  </Teleport>
</template>

<script setup lang="ts">
export interface Documento {
  titulo: string
  periodo?: string
  archivo: string
}

const props = defineProps<{ documento: Documento | null }>()
const emit = defineEmits<{ cerrar: [] }>()

const cerrar = () => emit('cerrar')

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.documento) cerrar()
}

// Bloquea el scroll de la página mientras el visor está abierto
watch(() => props.documento, (value) => {
  document.body.style.overflow = value ? 'hidden' : ''
})

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
