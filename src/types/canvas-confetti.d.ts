// Minimal typings for canvas-confetti (only the options this app uses).
declare module 'canvas-confetti' {
  interface Options {
    particleCount?: number
    spread?: number
    origin?: { x?: number; y?: number }
    colors?: string[]
  }
  export default function confetti(options?: Options): Promise<null> | null
}
