<template>
  <section id="siaco-informa" class="scroll-mt-24 bg-[#f4f4f4] px-6 py-20 md:py-28">
    <div class="mx-auto max-w-6xl">
      <!-- Encabezado -->
      <header v-reveal>
        <p class="text-sm font-bold uppercase tracking-widest text-brand-blue-900/55">Publicaciones</p>
        <h2 class="mt-2 text-3xl font-extrabold uppercase tracking-tight text-brand-blue-500 md:text-4xl">
          SIACO informa
        </h2>
        <p class="mt-4 max-w-2xl text-sm leading-relaxed text-brand-blue-900/70 md:text-base">
          {{ descripcion }}
        </p>
      </header>

      <!-- Destacado: el informe más reciente, aparte de la lista -->
      <article
        v-if="destacado"
        v-reveal
        class="mt-12 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-brand-blue-100 md:p-12"
      >
        <div class="flex flex-wrap items-center gap-3">
          <span class="inline-flex rounded-full bg-brand-blue-900/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-blue-900/75">
            Más reciente
          </span>
          <span class="text-xs font-bold uppercase tracking-widest text-brand-blue-900/55">
            {{ tipoLabel(destacado.tipo) }}
          </span>
        </div>

        <h3 class="mt-6 flex flex-wrap items-baseline gap-4 text-4xl font-extrabold leading-tight text-brand-blue-900 md:text-6xl">
          {{ destacado.encabezado }}
          <span v-if="destacado.numero" class="rounded-lg bg-brand-blue-900/5 px-3 py-1 text-base font-bold text-brand-blue-900/60">
            Nº {{ destacado.numero }}
          </span>
        </h3>

        <p class="mt-6 max-w-3xl text-sm leading-relaxed text-brand-blue-900/70 md:text-base">
          {{ descripcion }}
        </p>

        <div class="mt-8">
          <button
            type="button"
            class="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-500 transition hover:text-brand-blue-700"
            @click="activo = destacado"
          >
            Leer informe
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </article>

      <!-- Filtros -->
      <div v-reveal class="mt-12">
        <!-- Móvil: menú desplegable -->
        <label for="filtro-informes" class="block text-xs font-bold uppercase tracking-wider text-brand-blue-900/60 sm:hidden">
          Tipo de publicación
        </label>
        <select
          id="filtro-informes"
          :value="filtro"
          class="mt-2 w-full rounded-xl border border-transparent bg-white px-4 py-3 text-base text-brand-blue-900 ring-1 ring-brand-blue-100 outline-none transition focus:ring-4 focus:ring-brand-blue-500/15 sm:hidden"
          @change="alCambiarFiltro"
        >
          <option v-for="opcion in filtros" :key="opcion.valor" :value="opcion.valor">
            {{ opcion.etiqueta }} ({{ opcion.total }})
          </option>
        </select>

        <!-- Escritorio: botones -->
        <div class="hidden flex-wrap gap-3 sm:flex" role="tablist" aria-label="Filtrar publicaciones">
          <button
            v-for="opcion in filtros"
            :key="opcion.valor"
            type="button"
            role="tab"
            :aria-selected="filtro === opcion.valor"
            class="rounded-full px-5 py-2 text-sm font-semibold transition"
            :class="filtro === opcion.valor
              ? 'bg-brand-blue-500 text-white'
              : 'bg-white text-brand-blue-900/80 ring-1 ring-brand-blue-100 hover:ring-brand-blue-500'"
            @click="seleccionarFiltro(opcion.valor)"
          >
            {{ opcion.etiqueta }}
            <span class="ml-1 opacity-60">{{ opcion.total }}</span>
          </button>
        </div>
      </div>

      <!-- Tarjetas: solo las primeras tres; el resto se muestra con el botón -->
      <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(item, index) in visibles"
          :key="item.archivo"
          v-reveal="(index % 3) * 100"
          class="group flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-blue-100 transition hover:shadow-lg"
        >
          <div class="flex items-center justify-between gap-3">
            <span class="rounded-full bg-brand-blue-900/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-blue-900/75">
              {{ tipoLabel(item.tipo) }}
            </span>
            <span v-if="item.numero" class="text-sm font-bold text-brand-blue-900/55">Nº {{ item.numero }}</span>
          </div>

          <h3 class="mt-6 text-2xl font-extrabold leading-tight text-brand-blue-900">
            {{ item.encabezado }}
          </h3>
          <p class="mt-3 text-sm leading-relaxed text-brand-blue-900/70">
            {{ item.detalle || descripcion }}
          </p>

          <button
            type="button"
            class="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-brand-blue-500 transition hover:text-brand-blue-700"
            @click="activo = item"
          >
            Leer informe
            <svg class="h-4 w-4 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </article>
      </div>

      <div v-if="lista.length > LIMITE" class="mt-12 text-center">
        <button
          type="button"
          class="rounded-full border-2 border-brand-blue-500 px-8 py-3 font-semibold text-brand-blue-500 transition hover:bg-brand-blue-500 hover:text-white"
          @click="mostrarTodos = !mostrarTodos"
        >
          {{ mostrarTodos ? 'Ver menos' : `Ver todos los informes (${lista.length})` }}
        </button>
      </div>
    </div>

    <VisorPdf :documento="documentoActivo" @cerrar="activo = null" />
  </section>
</template>

<script setup lang="ts">
type Tipo = 'juridico' | 'extraordinario' | 'capsula'

interface Informe {
  tipo: Tipo
  encabezado: string
  numero: string
  detalle?: string
  archivo: string
}

const LIMITE = 3

const descripcion = 'Información aduanera y comercio exterior en el ámbito de agenciamiento aduanero.'

// Ruta pública del PDF (codifica espacios y caracteres especiales)
const ruta = (nombre: string) => `/informes/${encodeURIComponent(nombre)}`

// Informes ordenados del más reciente al más antiguo.
// Para agregar uno nuevo, sube el PDF a public/informes/ y añade un objeto aquí.
const informes: Informe[] = [
  { tipo: 'extraordinario', encabezado: 'Diciembre 2026', numero: '001', archivo: ruta('BOLETIN-JURIDICO-EXTRAORDINARIO-DICIEMBRE-2026-–-001.pdf') },
  { tipo: 'extraordinario', encabezado: 'Noviembre 2026', numero: '002', archivo: ruta('Boletin-Juridico-Extraordinario-Noviembre-2026-002.pdf') },
  { tipo: 'extraordinario', encabezado: 'Noviembre 2026', numero: '001', archivo: ruta('Boletin-Juridico-Extraordinario-Noviembre-2026-001-2.pdf') },
  { tipo: 'juridico', encabezado: 'Noviembre 2026', numero: '001', archivo: ruta('Boletin-Juridico-Noviembre-2026-001.pdf') },
  { tipo: 'extraordinario', encabezado: 'Octubre 2026', numero: '001', archivo: ruta('Boletin-Juridico-Extraordinario-Octubre-2026-001-1.pdf') },
  { tipo: 'juridico', encabezado: 'Septiembre 2026', numero: '002', archivo: ruta('Boletin-Juridico-Septiembre-2026-002.pdf') },
  { tipo: 'juridico', encabezado: 'Septiembre 2026', numero: '001', archivo: ruta('Boletin-Juridico-Septiembre-2026-001-1.pdf') },
  { tipo: 'juridico', encabezado: 'Agosto 2026', numero: '002', archivo: ruta('Boletin-Juridico-Agosto-2026-002.pdf') },
  { tipo: 'juridico', encabezado: 'Agosto 2026', numero: '001', archivo: ruta('Boletin-Juridico-Agosto-2026-001.pdf.pdf') },
  {
    tipo: 'capsula',
    encabezado: 'Proveedores ficticios',
    numero: '',
    detalle: 'Actualización DIAN',
    archivo: ruta('CAPSULA_INFORMATIVA_PROVEEDORES_FICTICIOS_SIACO-ACTUALIZACION-DIAN.pdf'),
  },
]

const etiquetas: Record<Tipo, string> = {
  juridico: 'Boletín jurídico',
  extraordinario: 'Boletín extraordinario',
  capsula: 'Cápsula informativa',
}

const tipoLabel = (tipo: Tipo) => etiquetas[tipo]

// El destacado es el más reciente y va aparte de la lista
const destacado = informes[0]!

const filtro = ref<'todos' | Tipo>('todos')
const mostrarTodos = ref(false)
const activo = ref<Informe | null>(null)

const filtros = computed(() => [
  { valor: 'todos' as const, etiqueta: 'Todos', total: informes.length },
  ...(Object.keys(etiquetas) as Tipo[]).map((tipo) => ({
    valor: tipo,
    etiqueta: etiquetas[tipo],
    total: informes.filter((i) => i.tipo === tipo).length,
  })),
])

// Con "Todos", el destacado ya se muestra arriba, así que no se repite en la lista
const lista = computed(() =>
  filtro.value === 'todos' ? informes.slice(1) : informes.filter((i) => i.tipo === filtro.value),
)

const visibles = computed(() => (mostrarTodos.value ? lista.value : lista.value.slice(0, LIMITE)))

const seleccionarFiltro = (valor: 'todos' | Tipo) => {
  filtro.value = valor
  mostrarTodos.value = false
}

// Menú desplegable de móvil
const alCambiarFiltro = (e: Event) => {
  seleccionarFiltro((e.target as HTMLSelectElement).value as 'todos' | Tipo)
}

const documentoActivo = computed(() =>
  activo.value
    ? {
        titulo: `${tipoLabel(activo.value.tipo)} · ${activo.value.encabezado}`,
        periodo: activo.value.numero ? `Nº ${activo.value.numero}` : undefined,
        archivo: activo.value.archivo,
      }
    : null,
)
</script>
