export type ChessSound = 'move' | 'capture' | 'castle' | 'check' | 'promote' | 'win' | 'lose' | 'draw' | 'illegal'

let ctx: AudioContext | null = null

function audio() {
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function knock(at: number, pitch: number, volume = 0.35) {
  const ac = audio()
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(pitch, at)
  osc.frequency.exponentialRampToValueAtTime(pitch * 0.45, at + 0.07)
  gain.gain.setValueAtTime(volume, at)
  gain.gain.exponentialRampToValueAtTime(0.001, at + 0.09)
  osc.connect(gain).connect(ac.destination)
  osc.start(at)
  osc.stop(at + 0.1)

  const length = Math.floor(ac.sampleRate * 0.02)
  const buffer = ac.createBuffer(1, length, ac.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length)
  const noise = ac.createBufferSource()
  const noiseGain = ac.createGain()
  noise.buffer = buffer
  noiseGain.gain.value = volume * 0.5
  noise.connect(noiseGain).connect(ac.destination)
  noise.start(at)
}

function beep(at: number, freq: number, duration: number, type: OscillatorType = 'square', volume = 0.08) {
  const ac = audio()
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, at)
  gain.gain.setValueAtTime(volume, at)
  gain.gain.exponentialRampToValueAtTime(0.001, at + duration)
  osc.connect(gain).connect(ac.destination)
  osc.start(at)
  osc.stop(at + duration + 0.02)
}

export function playChessSound(sound: ChessSound) {
  const now = audio().currentTime + 0.01
  switch (sound) {
    case 'move':
      knock(now, 220)
      break
    case 'capture':
      knock(now, 260, 0.45)
      knock(now + 0.06, 140, 0.45)
      break
    case 'castle':
      knock(now, 220)
      knock(now + 0.11, 200)
      break
    case 'check':
      knock(now, 220)
      beep(now + 0.05, 880, 0.09)
      beep(now + 0.16, 660, 0.12)
      break
    case 'promote':
      knock(now, 220)
      ;[523, 659, 784, 1047].forEach((f, i) => beep(now + 0.06 + i * 0.07, f, 0.1, 'square', 0.06))
      break
    case 'win':
      ;[523, 659, 784, 659, 1047].forEach((f, i) => beep(now + i * 0.12, f, 0.16, 'square', 0.07))
      break
    case 'lose':
      ;[392, 370, 349, 262].forEach((f, i) => beep(now + i * 0.22, f, 0.3, 'sawtooth', 0.05))
      break
    case 'draw':
      beep(now, 440, 0.18, 'triangle', 0.1)
      beep(now + 0.2, 440, 0.18, 'triangle', 0.1)
      break
    case 'illegal':
      beep(now, 110, 0.16, 'sawtooth', 0.06)
      break
  }
}
