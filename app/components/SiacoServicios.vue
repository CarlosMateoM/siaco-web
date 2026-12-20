<template>
  <section ref="seccion" id="servicios" class="scroll-mt-24 bg-brand-orange-500 px-6 py-20 text-white md:py-28">
    <div class="mx-auto max-w-6xl">
      <!-- Encabezado -->
      <header v-reveal>
        <p class="text-sm font-bold uppercase tracking-widest text-white/85">Servicios</p>
        <h2 class="mt-2 text-4xl font-extrabold uppercase tracking-tight md:text-5xl xl:text-6xl">
          Nuestros servicios
        </h2>
        <p class="mt-6 max-w-2xl text-base leading-relaxed text-white/95 md:text-lg">
          Nuestra agencia de aduanas ofrece una amplia gama de servicios brindando seguridad, agilidad y confiabilidad
          en todos los procesos de comercio exterior de nuestros clientes.
        </p>
      </header>

      <div class="mt-16 lg:grid lg:grid-cols-12 lg:items-start lg:gap-16">
        <!-- Imagen fija (escritorio): cambia según el servicio que se lee -->
        <div class="relative hidden overflow-hidden rounded-3xl shadow-xl lg:sticky lg:top-32 lg:col-span-5 lg:block lg:h-[520px]" aria-hidden="true">
          <div
            v-for="(servicio, i) in servicios"
            :key="servicio.titulo"
            class="absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none"
            :class="activo === i ? 'opacity-100' : 'opacity-0'"
          >
            <img :src="servicio.imagen" alt="" class="h-full w-full object-cover" loading="lazy" />
            <div class="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-blue-950/85 to-transparent p-8">
              <p class="text-xs font-bold uppercase tracking-widest text-white/85">Servicio {{ numero(i) }}</p>
              <p class="mt-1 text-2xl font-extrabold leading-tight text-white">{{ servicio.titulo }}</p>
            </div>
          </div>
        </div>

        <!-- Textos: cada bloque activa el cambio de imagen al llegar al centro de la pantalla -->
        <div class="lg:col-span-7">
          <article
            v-for="(servicio, i) in servicios"
            :key="servicio.titulo"
            :data-servicio="i"
            class="py-12 first:pt-0 lg:flex lg:min-h-[75vh] lg:flex-col lg:justify-center lg:py-0 lg:transition-opacity lg:duration-500 motion-reduce:transition-none"
            :class="activo === i ? 'lg:opacity-100' : 'lg:opacity-40'"
          >
            <!-- Imagen para móvil (en escritorio la reemplaza la imagen fija) -->
            <div class="mb-8 h-64 overflow-hidden rounded-3xl shadow-lg lg:hidden" aria-hidden="true">
              <img :src="servicio.imagen" alt="" class="h-full w-full object-cover" loading="lazy" />
            </div>

            <p class="text-sm font-bold uppercase tracking-widest text-white/85">Servicio {{ numero(i) }}</p>
            <h3 class="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">{{ servicio.titulo }}</h3>

            <div class="mt-6 space-y-4 text-base leading-relaxed text-white/95">
              <p v-for="parrafo in servicio.parrafos" :key="parrafo">{{ parrafo }}</p>
            </div>

            <ol v-if="servicio.lista" class="mt-6 space-y-2 text-base leading-relaxed text-white/95">
              <li v-for="(item, n) in servicio.lista" :key="item" class="flex gap-3">
                <span class="font-bold">{{ n + 1 }}.</span>
                <span>{{ item }}</span>
              </li>
            </ol>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Imágenes en public/images/servicios/ (generadas con IA)
const servicios = [
  {
    titulo: 'Importación, Exportación y Tránsitos',
    imagen: '/images/servicios/importacion.jpg',
    parrafos: [
      'Somos una Agencia de Aduanas Nivel 1, con cobertura en todo el territorio aduanero nacional. Contamos con personal altamente calificado que garantiza seguridad jurídica, optimización de tiempos y reducción de costos para su operación.',
    ],
  },
  {
    titulo: 'Consultoría en Comercio Exterior',
    imagen: '/images/servicios/consultoria.jpg',
    parrafos: [
      'Contamos con talento humano en permanente capacitación y desarrollo, lo que nos permite ofrecer servicios de consultoría en comercio exterior y agenciamiento aduanero, con alta seguridad jurídica y un firme compromiso con nuestros clientes.',
      'Brindamos atención personalizada, basada en una comunicación asertiva y continua, para acompañarlo en cada etapa de su operación.',
    ],
  },
  {
    titulo: 'Servicios Especiales',
    imagen: '/images/servicios/servicios-especiales.jpg',
    parrafos: [
      'Para la atención de sus operaciones, ponemos a su disposición un equipo de nomenclatura altamente calificado, especializado en los diferentes sectores de la economía, aportando conocimiento específico en cada caso.',
      'Contamos con sistemas de información de vanguardia que permiten un control efectivo de la gestión, generación de reportes, indicadores (KPIs) y trazabilidad, lo que nos permite atender cada proceso de forma más ágil, segura y eficiente.',
      'Los servicios incluyen:',
    ],
    lista: [
      'Soporte técnico en operaciones aduaneras.',
      'Nomenclatura y análisis de requisitos legales.',
      'Análisis de asuntos regulatorios.',
      'Gestión de importaciones y exportaciones temporales.',
      'Control de declaraciones especiales.',
      'Soporte jurídico y legal.',
      'Compromiso con la calidad (medición, indicadores, satisfacción del cliente).',
      'Servicio de clasificaciones oficiales ante la DIAN.',
    ],
  },
]

const numero = (i: number) => String(i + 1).padStart(2, '0')

const seccion = ref<HTMLElement | null>(null)
const activo = ref(0)
let observador: IntersectionObserver | null = null

// El servicio activo es el bloque que pasa por el centro de la pantalla
onMounted(() => {
  const bloques = seccion.value?.querySelectorAll<HTMLElement>('[data-servicio]')
  if (!bloques) return

  observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          activo.value = Number((entrada.target as HTMLElement).dataset.servicio)
        }
      })
    },
    { rootMargin: '-45% 0px -45% 0px' },
  )

  bloques.forEach((bloque) => observador?.observe(bloque))
})

onBeforeUnmount(() => {
  observador?.disconnect()
  observador = null
})
</script>
