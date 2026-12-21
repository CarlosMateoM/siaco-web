<template>
  <div ref="contenedor" class="isolate h-[460px] w-full overflow-hidden rounded-2xl shadow-sm ring-1 ring-brand-blue-100" />
</template>

<script setup lang="ts">
import 'leaflet/dist/leaflet.css'
import type { Map as LeafletMap, Marker } from 'leaflet'

export interface Sucursal {
  id: number
  nombre: string
  direccion: string
  lat: number
  lng: number
}

const props = defineProps<{
  sucursales: Sucursal[]
  activa: number | null
}>()

const contenedor = ref<HTMLElement | null>(null)
let mapa: LeafletMap | null = null
const marcadores = new Map<number, Marker>()

// Marcador con el logo de SIACO sobre una etiqueta blanca.
// Se usa divIcon porque los íconos por defecto de Leaflet se rompen con Vite.
const crearIcono = (L: typeof import('leaflet'), activo = false) =>
  L.divIcon({
    className: '',
    iconSize: [72, 48],
    iconAnchor: [36, 48],
    popupAnchor: [0, -46],
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;transform:scale(${activo ? 1.1 : 1});transition:transform .2s">
        <div style="display:flex;align-items:center;justify-content:center;width:64px;height:36px;border-radius:12px;background:#fff;box-shadow:0 6px 16px rgba(18,44,66,.25);border:2px solid ${activo ? '#2f74ad' : 'transparent'}">
          <img src="/images/siaco-logo.png" alt="" style="width:46px;height:auto" />
        </div>
        <div style="width:0;height:0;border-left:7px solid transparent;border-right:7px solid transparent;border-top:8px solid ${activo ? '#2f74ad' : '#fff'}"></div>
      </div>`,
  })

const contenidoPopup = (s: Sucursal) =>
  `<div style="font-family:inherit;min-width:180px">
     <p style="margin:0;font-weight:800;color:#122c42">${s.nombre}</p>
     <p style="margin:4px 0 0;font-size:13px;color:#122c42b3">${s.direccion}</p>
   </div>`

onMounted(async () => {
  if (!contenedor.value) return
  const L = await import('leaflet')

  mapa = L.map(contenedor.value, { scrollWheelZoom: false }).setView([4.6, -74.1], 5)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; OpenStreetMap',
    // OSM bloquea los tiles sin Referer; Azure envía Referrer-Policy: same-origin
    referrerPolicy: 'strict-origin-when-cross-origin',
  }).addTo(mapa)

  props.sucursales.forEach((s) => {
    const marcador = L.marker([s.lat, s.lng], { icon: crearIcono(L) })
      .addTo(mapa!)
      .bindPopup(contenidoPopup(s))
    marcadores.set(s.id, marcador)
  })
})

// Al elegir una sucursal en la lista, el mapa se centra en ella y abre su etiqueta
watch(() => props.activa, (id) => {
  if (!mapa || id === null) return
  const sucursal = props.sucursales.find((s) => s.id === id)
  const marcador = marcadores.get(id)
  if (!sucursal || !marcador) return
  mapa.flyTo([sucursal.lat, sucursal.lng], 15, { duration: 0.8 })
  marcador.openPopup()
})

onBeforeUnmount(() => {
  mapa?.remove()
  mapa = null
  marcadores.clear()
})
</script>
