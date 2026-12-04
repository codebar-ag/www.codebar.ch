const PERCENT_MS = 6000
const PAUSE_STEPS = 30
const PASS_MS = 2600
const BED_Y = 82
const LEFT = 52
const WIDTH = 24
const CENTER = LEFT + WIDTH / 2
const LAYER = 1.6
const NOZZLE_TRAVEL = 27

export const printerCard = () => ({
    status: '',

    init() {
        this.still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        this.frame()
    },

    destroy() {
        cancelAnimationFrame(this.raf)
    },

    frame() {
        const now = Date.now()
        const step = Math.floor(now / PERCENT_MS) % (101 + PAUSE_STEPS)
        const percent = Math.min(step, 100)
        const done = step > 100
        const idle = done || this.still
        const height = 1 + 21 * percent / 100
        const top = BED_Y - height

        const status = done ? this.$refs.badge.dataset.done : `${percent} %`
        if (status !== this.status) this.status = status

        const pass = now / PASS_MS
        const back = Math.floor(pass) % 2 === 1
        const eased = 0.5 - 0.5 * Math.cos(Math.PI * (pass % 1))
        const x = idle ? CENTER : LEFT + WIDTH * (back ? 1 - eased : eased)

        const { object, layer, head, gantry } = this.$refs
        object.setAttribute('height', height)
        object.setAttribute('y', top)
        layer.setAttribute('y', top - LAYER)
        layer.setAttribute('x', back ? x : LEFT)
        layer.setAttribute('width', idle ? 0 : back ? LEFT + WIDTH - x : x - LEFT)
        head.style.transform = `translateX(${x - CENTER}px)`
        gantry.style.transform = `translateY(${done ? 0 : NOZZLE_TRAVEL - height - LAYER}px)`

        this.raf = requestAnimationFrame(() => this.frame())
    },
})
