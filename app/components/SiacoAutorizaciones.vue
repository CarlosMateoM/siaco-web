<template>
  <section id="autorizaciones" class="scroll-mt-24 relative isolate overflow-hidden bg-[#f4f4f4] px-6 pb-20 pt-20 text-brand-blue-900 md:pb-28 md:pt-28">
    <div class="mx-auto max-w-6xl">
      <!-- Encabezado -->
      <header v-reveal>
        <p class="text-sm font-bold uppercase tracking-widest text-brand-blue-900/55">Documentos oficiales</p>
        <h2 class="mt-2 text-3xl font-extrabold uppercase tracking-tight text-brand-blue-500 md:text-4xl">Autorizaciones</h2>
        <p class="mt-4 max-w-2xl text-sm leading-relaxed text-brand-blue-900/70 md:text-base">
          Haga clic en cada documento para verlo. Puede abrirlo o descargarlo desde el visor.
        </p>
      </header>

      <!-- Tarjetas: cuadrícula de 2 columnas -->
      <div class="mt-12 grid gap-6 sm:grid-cols-2">
        <button
          v-for="(item, index) in autorizaciones"
          :key="item.archivo"
          v-reveal="(index % 2) * 100"
          type="button"
          class="group flex flex-col rounded-2xl bg-white p-6 text-left shadow-sm ring-1 ring-brand-blue-100 transition hover:shadow-lg focus-visible:outline-2 focus-visible:outline-brand-blue-500"
          :aria-label="`Ver documento: ${item.titulo}`"
          @click="activo = item"
        >
          <div class="flex items-center justify-between gap-3">
            <span class="rounded-full bg-brand-blue-900/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-blue-900/75">
              {{ item.etiqueta }}
            </span>
            <span v-if="item.numero" class="text-sm font-bold text-brand-blue-900/55">Nº {{ item.numero }}</span>
          </div>

          <div class="mt-6 flex items-center gap-5">
            <div class="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-blue-500 text-white" aria-hidden="true">
              <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" :d="iconos[item.icono]" />
              </svg>
            </div>
            <div>
              <h3 class="text-2xl font-extrabold leading-tight text-brand-blue-900">{{ item.titulo }}</h3>
              <p class="mt-1 text-sm text-brand-blue-900/70">{{ item.fecha }}</p>
            </div>
          </div>

          <span class="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-brand-blue-500 transition group-hover:text-brand-blue-700">
            Ver documento
            <svg class="h-4 w-4 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </button>
      </div>
    </div>

    <VisorPdf :documento="activo" @cerrar="activo = null" />
  </section>
</template>

<script setup lang="ts">
type Icono = 'autorizacion' | 'razonSocial' | 'oea'

interface Autorizacion {
  titulo: string
  etiqueta: string
  numero?: string
  fecha: string
  icono: Icono
  archivo: string
  periodo?: string
}

// Ruta pública del PDF (codifica espacios y caracteres especiales)
const ruta = (nombre: string) => `/informes/autorizaciones/${encodeURIComponent(nombre)}`

const autorizaciones: Autorizacion[] = [
  {
    titulo: 'Resolución de autorización',
    etiqueta: 'Autorización',
    numero: '01125',
    fecha: '3 de febrero de 2009',
    icono: 'autorizacion',
    archivo: ruta('1.-RESOLUCION-DE-AUTORIZACION-NO.-01125-3FEB2009-1.pdf'),
  },
  {
    titulo: 'Resolución',
    etiqueta: 'Autorización',
    numero: '0001830',
    fecha: '18 de febrero de 2009',
    icono: 'autorizacion',
    archivo: ruta('2.-RESOLUCION-NO.-0001830-18FEB2009-1.pdf'),
  },
  {
    titulo: 'Cambio de razón social',
    etiqueta: 'Razón social',
    numero: '012060',
    fecha: '18 de noviembre de 2011',
    icono: 'razonSocial',
    archivo: ruta('3.-RESOLUCION-CAMBIO-DE-RAZON-SOCIAL-NO.-012060-18NOV2011-1.pdf'),
  },
  {
    titulo: 'Certificación OEA',
    etiqueta: 'OEA',
    fecha: 'Fecha por confirmar',
    icono: 'oea',
    archivo: ruta('CERTIFICACION-OEA-SIACO-1.pdf'),
  },
]

// Íconos (trazos simples, estilo línea)
const iconos: Record<Icono, string> = {
  autorizacion: 'M9 12.75L11.25 15 15 9.75M9 4.5h6a2.25 2.25 0 012.25 2.25v12A2.25 2.25 0 0115 21H9a2.25 2.25 0 01-2.25-2.25v-12A2.25 2.25 0 019 4.5z',
  razonSocial: 'M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21',
  oea: 'M9 12.75L11.25 15 15 9.75m-3-7.5l8.25 3v4.5c0 5.25-3.75 9.75-8.25 11.25C7.5 21.75 3.75 17.25 3.75 12V7.5L12 4.5z',
}

const activo = ref<{ titulo: string, periodo?: string, archivo: string } | null>(null)
</script>
