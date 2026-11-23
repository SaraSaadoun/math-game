import * as Tone from 'tone'

// Short, synthesized cues only — no music, no audio files to license. A
// single shared synth voice plays a tiny note sequence per event.
const MUTE_KEY = 'mh-math-game-muted'

function audioSupported() {
  return typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)
}

let synth = null
function getSynth() {
  if (!synth) synth = new Tone.Synth().toDestination()
  return synth
}

export function isMuted() {
  try {
    return localStorage.getItem(MUTE_KEY) === '1'
  } catch {
    return false
  }
}

export function setMuted(muted) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0')
  } catch {
    /* ignore — storage unavailable, mute preference just won't persist */
  }
}

async function ensureAudioRunning() {
  if (Tone.getContext().state !== 'running') await Tone.start()
}

async function playNotes(notes) {
  if (isMuted() || !audioSupported()) return
  try {
    await ensureAudioRunning()
    const s = getSynth()
    const now = Tone.now()
    notes.forEach(([note, duration, offset]) => s.triggerAttackRelease(note, duration, now + offset))
  } catch {
    /* ignore — a browser/test environment without usable audio shouldn't break the game */
  }
}

export function playCorrectJingle() {
  return playNotes([
    ['C5', '16n', 0],
    ['E5', '16n', 0.12],
  ])
}

export function playWrongJingle() {
  return playNotes([['A3', '8n', 0]])
}

export function playWinJingle() {
  return playNotes([
    ['C5', '16n', 0],
    ['E5', '16n', 0.12],
    ['G5', '8n', 0.24],
  ])
}
