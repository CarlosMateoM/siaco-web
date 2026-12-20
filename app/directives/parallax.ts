import type { Directive } from 'vue'

// v-parallax="velocidad"  →  el elemento se desplaza más lento que el scroll (efecto de profundidad).
// Se mide respecto a la sección que lo contiene (su padre directo).
const listeners = new WeakMap<HTMLElement, () => void>()

const parallax: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const velocidad = binding.value ?? 0.2
    let pendiente = false

    const actualizar = () => {
      pendiente = false
      const contenedor = el.parentElement ?? el
      const r = contenedor.getBoundingClientRect()
      el.style.transform = `translate3d(0, ${(-r.top * velocidad).toFixed(1)}px, 0)`
    }

    const alBajar = () => {
      if (!pendiente) {
        pendiente = true
        requestAnimationFrame(actualizar)
      }
    }

    window.addEventListener('scroll', alBajar, { passive: true })
    listeners.set(el, () => window.removeEventListener('scroll', alBajar))
    actualizar()
  },
  unmounted(el) {
    listeners.get(el)?.()
    listeners.delete(el)
  },
}

export default parallax
