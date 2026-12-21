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
            <a
              :href="documento.archivo"
              target="_blank"
              rel="noopener"
              class="rounded-full border border-brand-blue-200 px-4 py-1.5 text-sm font-semibold text-brand-blue-500 transition hover:bg-brand-blue-50"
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

        <iframe v-if="!pantallaChica" :src="documento.archivo" :title="documento.titulo" class="h-full w-full" />
        <!-- En celulares el navegador no muestra el PDF incrustado: se ofrece abrirlo en otra pestaña -->
        <div v-else class="flex flex-1 flex-col items-center justify-center gap-5 p-8 text-center">
          <p class="text-sm leading-relaxed text-brand-blue-900/70">
            Este documento se abre mejor en una pestaña nueva de tu navegador.
          </p>
          <a
            :href="documento.archivo"
            target="_blank"
            rel="noopener"
            class="rounded-full bg-brand-blue-500 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-brand-blue-700"
          >
            Abrir PDF
          </a>
        </div>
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

// Pantallas menores a sm (640px): no se incrusta el PDF
const pantallaChica = ref(false)

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  pantallaChica.value = window.matchMedia('(max-width: 639px)').matches
})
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
