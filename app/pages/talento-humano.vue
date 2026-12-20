<template>
  <div class="bg-[#f4f4f4] text-brand-blue-900">
    <!-- Encabezado -->
    <section class="relative isolate overflow-hidden bg-linear-to-br from-brand-blue-700 via-brand-blue-600 to-brand-blue-900 px-6 pb-40 pt-44 text-white">
      <div class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(238,93,66,0.22),transparent_45%)]" aria-hidden="true" />
      <div class="mx-auto max-w-7xl">
        <p class="text-sm font-bold uppercase tracking-widest text-brand-blue-200">SIACO</p>
        <h1 class="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">Talento Humano</h1>
        <p class="mt-6 max-w-2xl text-base leading-relaxed text-brand-blue-100 md:text-lg">
          Conozca al equipo que hace posible nuestra operación.
        </p>
      </div>
      <svg class="absolute inset-x-0 -bottom-px h-24 w-full text-[#f4f4f4]" viewBox="0 0 1440 120" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
        <path d="M0,80 C360,140 1080,20 1440,70 L1440,120 L0,120 Z" />
      </svg>
    </section>

    <div class="mx-auto max-w-7xl space-y-16 px-6 pb-24 pt-16">
      <section v-for="grupo in grupos" :key="grupo.titulo">
        <h2 class="mb-8 text-2xl font-bold text-brand-blue-500 md:text-3xl">{{ grupo.titulo }}</h2>

        <ul class="personas" :class="`personas--${grupo.columnas}`">
          <li
            v-for="(persona, index) in grupo.personas"
            :key="persona.nombre"
            v-reveal="index * 80"
            class="persona"
          >
            <div class="persona__avatar">{{ iniciales(persona.nombre) }}</div>
            <h3 class="persona__nombre">{{ persona.nombre }}</h3>
            <p class="persona__cargo">
              <span class="font-bold text-brand-blue-900">Cargo:</span> {{ persona.cargo }}
            </p>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Talento Humano | Agencia de Aduanas SIACO S.A.S.',
  meta: [
    { name: 'description', content: 'Equipo directivo, gerentes, directores de sucursal y agentes de aduanas de SIACO.' },
  ],
})

// Personal de la agencia. Para agregar a alguien, añade un objeto { nombre, cargo } al grupo correspondiente.
// "columnas": 3 para Representantes Legales; 4 para el resto de grupos (en pantallas grandes).
// Agente de Aduanas: la lista continúa; faltan los nombres posteriores a "Alejandra Sánchez".
const grupos = [
  {
    titulo: 'Representantes Legales',
    columnas: 3,
    personas: [
      { nombre: 'Blanca Nidia Santa', cargo: 'Representante Legal Suplente' },
      { nombre: 'Margarita del Socorro Noreña Florez', cargo: 'Representante Legal Principal' },
      { nombre: 'Omar Gutierrez Mayorga', cargo: 'Representante Legal Suplente' },
    ],
  },
  {
    titulo: 'Gerentes',
    columnas: 4,
    personas: [
      { nombre: 'Absalon Gonzalez Rojas', cargo: 'Gerente Técnico Aduanero' },
      { nombre: 'Carlos Gaitan', cargo: 'Gerente General' },
      { nombre: 'Fernando Rodriguez', cargo: 'Gerente de Servicios' },
      { nombre: 'Nidia Santa', cargo: 'Gerente de Servicios' },
      { nombre: 'Omar Gutierrez Mayorga', cargo: 'Gerente Asuntos Legales' },
    ],
  },
  {
    titulo: 'Directores de Sucursales',
    columnas: 4,
    personas: [
      { nombre: 'Andres Felipe Quintero Duque', cargo: 'Director de Sucursal Rio Negro Antioquia' },
      { nombre: 'Elena Maria Cabrera Quintana', cargo: 'Director de Sucursal Cartagena' },
      { nombre: 'Isel Moran', cargo: 'Director de Sucursal Ipiales' },
      { nombre: 'Jamileth Betancourt Osorno', cargo: 'Director de Sucursal Buenaventura' },
      { nombre: 'Omar Vanegas', cargo: 'Director de Sucursal de Cali' },
    ],
  },
  {
    titulo: 'Agente de Aduanas',
    columnas: 4,
    personas: [
      { nombre: 'Adriana Londoño Muñoz', cargo: 'Agente de Aduanas' },
      { nombre: 'Adriana Sarmiento G.', cargo: 'Agente de Aduanas' },
      { nombre: 'Aidee Katherine Montaño', cargo: 'Agente de Aduanas' },
      { nombre: 'Alba Yolima Quevedo', cargo: 'Agente de Aduanas' },
      { nombre: 'Alejandra Sánchez', cargo: 'Agente de Aduanas' },
    ],
  },
]

// Iniciales del primer nombre y del último apellido (ej.: "Margarita del Socorro Noreña Florez" → "MF")
const iniciales = (nombre: string) => {
  const partes = nombre.split(' ').filter(Boolean)
  const primera = partes[0]?.[0] ?? ''
  const ultima = partes[partes.length - 1]?.[0] ?? ''
  return (primera + ultima).toUpperCase()
}
</script>

<style scoped>
.personas {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: minmax(0, 1fr);
}

@media (min-width: 640px) {
  .personas {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .personas--3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    max-width: 56rem;
    margin-inline: auto;
  }
  .personas--4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.persona {
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 0.75rem;
  background: #fff;
  padding: 1.75rem 1.5rem;
  text-align: center;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  outline: 1px solid rgba(47, 116, 173, 0.12);
  outline-offset: -1px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.persona:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px -8px rgba(18, 44, 66, 0.25);
}

.persona__avatar {
  display: flex;
  width: 3.5rem;
  height: 3.5rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: linear-gradient(135deg, #2f74ad, #193f5d);
  color: #fff;
  font-size: 1.125rem;
  font-weight: 700;
}

.persona__nombre {
  margin-top: 1rem;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.35;
  color: #122c42;
}

.persona__cargo {
  margin-top: 0.5rem;
  font-size: 0.95rem;
  line-height: 1.5;
  color: rgba(18, 44, 66, 0.8);
}
</style>
