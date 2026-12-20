import type { Directive } from 'vue'

// v-tilt  →  la tarjeta se inclina en 3D siguiendo el cursor.
const INCLINACION_MAXIMA = 8 // grados

const tilt: Directive<HTMLElement> = {
  mounted(el) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Solo en dispositivos con puntero (no en pantallas táctiles)
    if (!window.matchMedia('(hover: hover)').matches) return

    el.classList.add('tilt')

    const mover = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(900px) rotateX(${(-y * INCLINACION_MAXIMA).toFixed(2)}deg) rotateY(${(x * INCLINACION_MAXIMA).toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`
    }

    const salir = () => {
      el.style.transform = ''
    }

    el.addEventListener('mousemove', mover)
    el.addEventListener('mouseleave', salir)
  },
}

export default tilt
