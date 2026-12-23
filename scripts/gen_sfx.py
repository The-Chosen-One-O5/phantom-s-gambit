import os
import wave
import numpy as np

SR = 24000
OUT_DIR = "/workspace/assets/audio"
os.makedirs(OUT_DIR, exist_ok=True)

def save_wav(name, data):
    data = np.asarray(data, dtype=np.float32)
    peak = np.max(np.abs(data)) + 1e-9
    if peak > 0.95:
        data = data * (0.92 / peak)
    pcm = np.clip(data * 32767.0, -32768, 32767).astype(np.int16)
    path = os.path.join(OUT_DIR, name)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())

def lowpass(x, cutoff_hz):
    rc = 1.0 / (2.0 * np.pi * cutoff_hz)
    dt = 1.0 / SR
    alpha = dt / (rc + dt)
    y = np.zeros_like(x)
    prev = 0.0
    for i in range(len(x)):
        prev = prev + alpha * (x[i] - prev)
        y[i] = prev
    return y

rng = np.random.default_rng(42)

# 1. Deep muffled hollow wooden thud (piece move)
def gen_thud():
    dur = 0.34
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Pitch-dropping hollow wood resonance
    f0 = 135.0 * np.exp(-t * 14.0) + 52.0
    phase = 2.0 * np.pi * np.cumsum(f0) / SR
    body = np.sin(phase) * np.exp(-t * 15.0) * 0.85
    hollow = np.sin(2.0 * np.pi * 245.0 * t) * np.exp(-t * 28.0) * 0.32
    knock = lowpass(rng.normal(0, 1, len(t)), 500.0) * np.exp(-t * 48.0) * 0.7
    save_wav("thud.wav", body + hollow + knock)

# 2. Subtle wood select click
def gen_select():
    dur = 0.09
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    tone = np.sin(2.0 * np.pi * 420.0 * t) * np.exp(-t * 55.0) * 0.45
    click = lowpass(rng.normal(0, 1, len(t)), 1400.0) * np.exp(-t * 85.0) * 0.45
    save_wav("select.wav", tone + click)

# 3. Queen spectral sword slash
def gen_slash():
    dur = 0.55
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    noise = rng.normal(0, 1, len(t))
    whoosh = lowpass(noise, 2600.0) * np.sin(np.pi * np.clip(t / 0.24, 0, 1)) * np.exp(-t * 5.0) * 0.75
    ring = (
        np.sin(2.0 * np.pi * (1420.0 - 480.0 * t) * t) * 0.38
        + np.sin(2.0 * np.pi * (2180.0 - 650.0 * t) * t) * 0.22
    ) * np.exp(-t * 8.5)
    cut = lowpass(noise, 900.0) * np.exp(-((t - 0.14) ** 2) / 0.0008) * 0.8
    save_wav("slash.wav", whoosh + ring + cut)

# 4. Bishop dark arcane magic blast
def gen_magic():
    dur = 0.65
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    freq = 280.0 + 780.0 * np.exp(-t * 5.5) + 45.0 * np.sin(2.0 * np.pi * 32.0 * t)
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    beam = (np.sin(phase) + 0.4 * np.sin(phase * 1.5)) * np.exp(-t * 4.5) * 0.65
    crackle = lowpass(rng.normal(0, 1, len(t)), 3200.0) * (np.abs(np.sin(2.0 * np.pi * 24.0 * t)) > 0.7) * np.exp(-t * 5.0) * 0.45
    boom = np.sin(2.0 * np.pi * 75.0 * t) * np.exp(-t * 7.0) * 0.55
    save_wav("magic.wav", beam + crackle + boom)

# 5. Rook heavy slam & splinter crush
def gen_crush():
    dur = 0.68
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    f0 = 110.0 * np.exp(-t * 10.0) + 34.0
    sub = np.sin(2.0 * np.pi * np.cumsum(f0) / SR) * np.exp(-t * 6.5) * 0.95
    crunch = lowpass(rng.normal(0, 1, len(t)), 1600.0) * np.exp(-t * 12.0) * 0.85
    # Wood splinters crackling slightly after impact
    splinter = lowpass(rng.normal(0, 1, len(t)), 3600.0) * np.exp(-((t - 0.08) ** 2) / 0.004) * 0.55
    save_wav("crush.wav", sub + crunch + splinter)

# 6. Knight leap & trample charge
def gen_charge():
    dur = 0.48
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    clack1 = lowpass(rng.normal(0, 1, len(t)), 900.0) * np.exp(-((t - 0.05) ** 2) / 0.0004) * 0.6
    clack2 = lowpass(rng.normal(0, 1, len(t)), 1100.0) * np.exp(-((t - 0.14) ** 2) / 0.0005) * 0.7
    slam = np.sin(2.0 * np.pi * 95.0 * np.exp(-np.maximum(t - 0.20, 0) * 12.0) * np.maximum(t - 0.20, 0)) * np.exp(-np.maximum(t - 0.20, 0) * 11.0) * (t >= 0.20) * 0.9
    save_wav("charge.wav", clack1 + clack2 + slam)

# 7. Pawn / King jab impact
def gen_jab():
    dur = 0.30
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    punch = np.sin(2.0 * np.pi * (190.0 * np.exp(-t * 18.0) + 60.0) * t) * np.exp(-t * 16.0) * 0.8
    snap = lowpass(rng.normal(0, 1, len(t)), 2200.0) * np.exp(-t * 36.0) * 0.65
    save_wav("jab.wav", punch + snap)

# 8. Candle blood-red flare roar
def gen_candle_roar():
    dur = 0.95
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = (1.0 - np.exp(-t * 18.0)) * np.exp(-t * 2.8)
    rumble = lowpass(rng.normal(0, 1, len(t)), 340.0) * env * 1.1
    whoosh = lowpass(rng.normal(0, 1, len(t)), 1400.0) * env * 0.55
    ominous = np.sin(2.0 * np.pi * 62.0 * t) * env * 0.45
    save_wav("candle_roar.wav", rumble + whoosh + ominous)

# 9. Ragged panicked host gasp
def gen_gasp():
    dur = 0.65
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    noise = rng.normal(0, 1, len(t))
    # Breath formant around 850Hz
    env = np.sin(np.pi * np.clip(t / 0.55, 0, 1)) ** 1.4
    breath = (lowpass(noise, 1500.0) - lowpass(noise, 450.0)) * env * 0.95
    tremolo = 0.7 + 0.3 * np.sin(2.0 * np.pi * 22.0 * t)
    raspy = np.sin(2.0 * np.pi * (155.0 + 35.0 * t) * t) * env * 0.22
    save_wav("gasp.wav", (breath + raspy) * tremolo)

# 10. Revolver gunshot (Checkmate loss)
def gen_gunshot():
    dur = 1.35
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    noise = rng.normal(0, 1, len(t))
    crack = noise * np.exp(-t * 32.0) * 1.15
    boom = np.sin(2.0 * np.pi * (120.0 * np.exp(-t * 16.0) + 38.0) * t) * np.exp(-t * 8.0) * 0.9
    tail = lowpass(noise, 680.0) * np.exp(-t * 3.2) * 0.55
    save_wav("gunshot.wav", crack + boom + tail)

# 11. Host shatter into ash (Player Victory)
def gen_shatter():
    dur = 1.4
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    noise = rng.normal(0, 1, len(t))
    burst = lowpass(noise, 3400.0) * np.exp(-t * 5.0) * 0.8
    chime = (
        np.sin(2.0 * np.pi * 880.0 * t) * 0.25
        + np.sin(2.0 * np.pi * 1318.0 * t) * 0.20
        + np.sin(2.0 * np.pi * 587.0 * t) * 0.25
    ) * np.exp(-t * 2.4)
    sub = np.sin(2.0 * np.pi * 55.0 * t) * np.exp(-t * 3.0) * 0.65
    save_wav("shatter.wav", burst + chime + sub)

# 12. Heartbeat lub-dub
def gen_heartbeat():
    dur = 0.75
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    lub = np.sin(2.0 * np.pi * 54.0 * t) * np.exp(-((t - 0.08) ** 2) / 0.0022) * 0.95
    dub = np.sin(2.0 * np.pi * 46.0 * t) * np.exp(-((t - 0.28) ** 2) / 0.0028) * 0.75
    save_wav("heartbeat.wav", lub + dub)

# 13. Unsettling dissonant chime
def gen_whisper_chime():
    dur = 0.85
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = (1.0 - np.exp(-t * 25.0)) * np.exp(-t * 3.2)
    s = (
        np.sin(2.0 * np.pi * 311.13 * t) * 0.45  # D#4
        + np.sin(2.0 * np.pi * 329.63 * t) * 0.40  # E4 (minor second dissonance)
        + np.sin(2.0 * np.pi * 622.25 * t) * 0.18
    ) * env
    save_wav("whisper_chime.wav", s)

# 14. Overhead bulb electrical blast & glass shatter
def gen_bulb_pop():
    dur = 0.85
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    noise = rng.normal(0, 1, len(t))
    # Sharp electrical arc snap & filament pop
    pop = noise * np.exp(-t * 58.0) * 1.25
    thump = np.sin(2.0 * np.pi * (180.0 * np.exp(-t * 28.0) + 55.0) * t) * np.exp(-t * 24.0) * 0.65
    # High-frequency glass burst
    glass_burst = (noise - lowpass(noise, 2400.0)) * np.exp(-t * 14.0) * 0.95
    # Tinkling glass shards landing on the wooden board
    tinkles = np.zeros_like(t)
    shard_times = [0.09, 0.14, 0.19, 0.25, 0.31, 0.38, 0.46, 0.54]
    shard_freqs = [4200, 5600, 3800, 6200, 4900, 5300, 4100, 5900]
    for st, sf in zip(shard_times, shard_freqs):
        dt_s = np.maximum(t - st, 0.0)
        mask = (t >= st).astype(np.float32)
        tinkles += mask * np.sin(2.0 * np.pi * sf * dt_s) * np.exp(-dt_s * 42.0) * 0.16
    save_wav("bulb_pop.wav", pop + thump + glass_burst + tinkles)

gen_thud()
gen_select()
gen_slash()
gen_magic()
gen_crush()
gen_charge()
gen_jab()
gen_candle_roar()
gen_gasp()
gen_gunshot()
gen_shatter()
gen_heartbeat()
gen_whisper_chime()
gen_bulb_pop()
print("Generated 14 SFX wav files in", OUT_DIR)
