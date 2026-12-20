<template>
  <section id="contacto" class="scroll-mt-24 bg-[#f4f4f4] px-6 py-20 text-brand-blue-900 md:py-28">
    <div class="mx-auto max-w-6xl lg:grid lg:grid-cols-12 lg:items-start lg:gap-16">
      <!-- Columna izquierda: encabezado y datos -->
      <div class="lg:col-span-5">
        <header v-reveal>
          <p class="text-sm font-bold uppercase tracking-widest text-brand-blue-900/55">Contacto</p>
          <h2 class="mt-2 text-3xl font-extrabold uppercase tracking-tight text-brand-blue-500 md:text-4xl">
            Contáctenos
          </h2>
          <p class="mt-4 max-w-md text-sm leading-relaxed text-brand-blue-900/70 md:text-base">
            Póngase en contacto con nosotros y resuelva sus dudas e inquietudes.
          </p>
        </header>

        <ul class="mt-10 space-y-7">
          <li v-for="(dato, index) in datos" :key="dato.titulo" v-reveal="index * 120" class="flex gap-4">
            <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-blue-500 text-white" aria-hidden="true">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" :d="dato.icono" />
              </svg>
            </span>
            <div>
              <p class="text-xs font-bold uppercase tracking-wider text-brand-blue-900/55">{{ dato.titulo }}</p>
              <p v-for="linea in dato.lineas" :key="linea" class="mt-1 text-base font-semibold text-brand-blue-900">
                {{ linea }}
              </p>
            </div>
          </li>
        </ul>
      </div>

      <!-- Columna derecha: formulario -->
      <form
        v-reveal="120"
        class="mt-12 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-brand-blue-100 md:p-10 lg:col-span-7 lg:mt-0"
        novalidate
        @submit.prevent="enviar"
      >
        <div class="grid gap-5 md:grid-cols-2">
          <div v-for="campo in camposCortos" :key="campo.name">
            <label :for="campo.name" class="block text-xs font-bold uppercase tracking-wider text-brand-blue-900/60">
              {{ campo.label }}
            </label>
            <input
              :id="campo.name"
              v-model="form[campo.name]"
              :type="campo.type"
              :name="campo.name"
              :autocomplete="campo.autocomplete"
              :aria-invalid="!!errores[campo.name]"
              class="mt-2"
              :class="claseCampo"
              @input="errores[campo.name] = ''"
            />
            <p v-if="errores[campo.name]" class="mt-1.5 text-xs font-semibold text-brand-orange-600" role="alert">
              {{ errores[campo.name] }}
            </p>
          </div>

          <!-- Servicio: botones en lugar de menú desplegable -->
          <div class="md:col-span-2">
            <p class="text-xs font-bold uppercase tracking-wider text-brand-blue-900/60">Servicio de interés</p>
            <div class="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Servicio de interés">
              <button
                v-for="servicio in servicios"
                :key="servicio"
                type="button"
                role="radio"
                :aria-checked="form.servicio === servicio"
                class="rounded-full px-4 py-2 text-sm font-semibold transition"
                :class="form.servicio === servicio
                  ? 'bg-brand-blue-500 text-white'
                  : 'bg-[#f4f4f4] text-brand-blue-900/80 hover:ring-1 hover:ring-brand-blue-500'"
                @click="seleccionarServicio(servicio)"
              >
                {{ servicio }}
              </button>
            </div>
            <p v-if="errores.servicio" class="mt-1.5 text-xs font-semibold text-brand-orange-600" role="alert">
              {{ errores.servicio }}
            </p>
          </div>

          <div class="md:col-span-2">
            <label for="ciudad" class="block text-xs font-bold uppercase tracking-wider text-brand-blue-900/60">
              Ciudad y país de la operación
            </label>
            <input
              id="ciudad"
              v-model="form.ciudad"
              type="text"
              name="ciudad"
              :aria-invalid="!!errores.ciudad"
              class="mt-2"
              :class="claseCampo"
              @input="errores.ciudad = ''"
            />
            <p v-if="errores.ciudad" class="mt-1.5 text-xs font-semibold text-brand-orange-600" role="alert">
              {{ errores.ciudad }}
            </p>
          </div>

          <div class="md:col-span-2">
            <label for="mensaje" class="block text-xs font-bold uppercase tracking-wider text-brand-blue-900/60">Mensaje</label>
            <textarea
              id="mensaje"
              v-model="form.mensaje"
              name="mensaje"
              rows="5"
              :aria-invalid="!!errores.mensaje"
              class="mt-2 resize-y"
              :class="claseCampo"
              @input="errores.mensaje = ''"
            />
            <p v-if="errores.mensaje" class="mt-1.5 text-xs font-semibold text-brand-orange-600" role="alert">
              {{ errores.mensaje }}
            </p>
          </div>
        </div>

        <div class="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p v-if="pendiente" class="text-sm font-semibold text-brand-blue-500" role="status">
            Formulario listo. Falta conectar el envío de correos para que llegue al equipo de SIACO.
          </p>
          <span v-else />
          <button
            type="submit"
            class="rounded-full bg-brand-orange-500 px-10 py-3.5 font-semibold text-white shadow-md transition hover:bg-brand-orange-600"
          >
            Enviar mensaje
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
const claseCampo = 'w-full rounded-xl border border-transparent bg-[#f4f4f4] px-4 py-3 text-base text-brand-blue-900 placeholder:text-brand-blue-900/40 outline-none transition focus:border-brand-blue-500 focus:bg-white focus:ring-4 focus:ring-brand-blue-500/15 aria-[invalid=true]:border-brand-orange-500'

const servicios = [
  'Importación',
  'Exportación',
  'Tránsito',
  'Consultoría en comercio exterior',
  'Servicios especiales',
]

const camposCortos = [
  { name: 'nombre', label: 'Nombre completo', type: 'text', autocomplete: 'name' },
  { name: 'correo', label: 'Correo electrónico', type: 'email', autocomplete: 'email' },
  { name: 'telefono', label: 'Teléfono', type: 'tel', autocomplete: 'tel' },
  { name: 'empresa', label: 'Empresa', type: 'text', autocomplete: 'organization' },
  { name: 'cargo', label: 'Cargo', type: 'text', autocomplete: 'organization-title' },
] as const

const form = reactive({
  nombre: '',
  correo: '',
  telefono: '',
  empresa: '',
  cargo: '',
  servicio: '',
  ciudad: '',
  mensaje: '',
})

const errores = reactive<Record<string, string>>({})
const pendiente = ref(false)

const seccionVacia = 'Este campo es obligatorio.'

const seleccionarServicio = (servicio: string) => {
  form.servicio = servicio
  errores.servicio = ''
}

const validar = () => {
  let valido = true
  const obligatorios: (keyof typeof form)[] = ['nombre', 'correo', 'telefono', 'empresa', 'cargo', 'servicio', 'ciudad', 'mensaje']

  obligatorios.forEach((campo) => {
    errores[campo] = form[campo].trim() ? '' : seccionVacia
    if (errores[campo]) valido = false
  })

  if (!errores.correo && !/^\S+@\S+\.\S+$/.test(form.correo)) {
    errores.correo = 'Ingrese un correo electrónico válido.'
    valido = false
  }

  return valido
}

const enviar = () => {
  pendiente.value = false
  if (!validar()) return
  // TODO: conectar aquí el envío (API o servicio de correo) para que el mensaje llegue al equipo.
  pendiente.value = true
}

const datos = [
  {
    titulo: 'Nuestro correo',
    icono: 'M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75',
    lineas: [siacoContacto.correo],
  },
  {
    titulo: 'Llámanos',
    icono: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z',
    lineas: siacoContacto.telefonos,
  },
  {
    titulo: 'Nuestra dirección',
    icono: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0115 0z',
    lineas: [siacoContacto.direccion],
  },
]
</script>
