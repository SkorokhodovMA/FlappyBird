"use strict";

function analyzeRhythm(buffer) {
  const channel = buffer.getChannelData(0);
  const hop = Math.round(buffer.sampleRate / 100);
  const interval = hop / buffer.sampleRate;
  const intro = Math.min(4, Math.max(0, (buffer.duration - 29) / 4));
  const first = Math.round(intro * buffer.sampleRate);
  const steps = Math.floor(Math.min(32 * buffer.sampleRate, channel.length - first) / hop);
  if (steps < 800) throw new Error("Audio is too short");

  const novelty = new Float32Array(steps);
  const coefficient = 1 - Math.exp(-2 * Math.PI * 150 / buffer.sampleRate);
  let low = 0;
  let previousEnergy = 0;
  for (let block = 0; block < steps; block++) {
    let bass = 0;
    let high = 0;
    const offset = first + block * hop;
    for (let sample = offset; sample < offset + hop; sample++) {
      low += coefficient * (channel[sample] - low);
      bass += low * low;
      const remainder = channel[sample] - low;
      high += remainder * remainder;
    }
    const energy = Math.log1p(600 * bass / hop) + 0.35 * Math.log1p(300 * high / hop);
    if (block > 2) novelty[block] = Math.max(0, energy - previousEnergy);
    previousEnergy += (energy - previousEnergy) * 0.35;
  }

  const strength = novelty.reduce((sum, value) => sum + value * value, 0);
  if (strength < 0.001) throw new Error("No audible beat");
  const periods = new Float32Array(90);
  let lag = 50;
  let best = 0;
  for (let candidate = 31; candidate <= 84; candidate++) {
    let sum = 0;
    for (let index = candidate; index < steps; index++) sum += novelty[index] * novelty[index - candidate];
    const weight = 1 - Math.min(0.13, Math.abs(candidate - 50) / 250);
    periods[candidate] = sum / (steps - candidate) * weight;
    if (periods[candidate] > best) {
      best = periods[candidate];
      lag = candidate;
    }
  }
  if (best < strength / steps * 0.07) throw new Error("No stable beat");

  // Refine the period and phase against the stronger attacks in this excerpt.
  const peaks = [];
  for (let index = 2; index < steps - 2; index++) {
    if (novelty[index] > novelty[index - 1] && novelty[index] >= novelty[index + 1]) peaks.push(index);
  }
  let period = lag;
  let phase = 0;
  let coherence = 0;
  for (let candidate = lag - 0.9; candidate <= lag + 0.91; candidate += 0.05) {
    let real = 0;
    let imaginary = 0;
    for (const peak of peaks) {
      const angle = peak * 2 * Math.PI / candidate;
      const weight = novelty[peak] ** 2;
      real += Math.cos(angle) * weight;
      imaginary += Math.sin(angle) * weight;
    }
    const sum = Math.hypot(real, imaginary);
    if (sum > coherence) {
      coherence = sum;
      period = candidate;
      phase = ((Math.atan2(imaginary, real) / (2 * Math.PI) + 1) % 1) * candidate;
    }
  }
  const beatInterval = period * interval;
  const firstBeat = intro + phase * interval + beatInterval;
  const start = Math.max(0, firstBeat - beatInterval);
  const duration = Math.min(29, buffer.duration - start - 0.05);
  const beats = [];
  for (let cue = firstBeat - start; cue < duration - 0.2; cue += beatInterval) beats.push(cue);
  if (beats.length < 10) throw new Error("Not enough beats");
  return { start, duration, beats };
}
