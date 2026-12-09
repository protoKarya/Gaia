import json, time, wave, array
from pathlib import Path

out = Path(r"N:\Gaia\gaia\sovereign-local\results\voice-rtt-002")
voice = r"N:\Gaia\gaia\sovereign-local\voices\en_US-lessac-medium.onnx"
metrics = {"ok": False}

prompt_text = "Gaia nest check. Reply with the words voice probe ok."
t0 = time.perf_counter()
from piper.voice import PiperVoice
v = PiperVoice.load(voice)
prompt_wav = out / "prompt.wav"
with wave.open(str(prompt_wav), "wb") as w:
    v.synthesize_wav(prompt_text, w)
metrics["tts_prompt_s"] = round(time.perf_counter() - t0, 3)

# load pcm for whisper FeatureExtractor path
import numpy as np
with wave.open(str(prompt_wav), "rb") as w:
    sr = w.getframerate()
    n = w.getnframes()
    raw = w.readframes(n)
    audio = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    if w.getnchannels() > 1:
        audio = audio.reshape(-1, w.getnchannels()).mean(axis=1)

t1 = time.perf_counter()
from faster_whisper import WhisperModel
model = WhisperModel("base", device="cpu", compute_type="int8")
metrics["whisper_load_s"] = round(time.perf_counter() - t1, 3)

t2 = time.perf_counter()
segments, info = model.transcribe(audio, language="en", beam_size=1)
asr_text = " ".join(s.text.strip() for s in segments).strip()
metrics["asr_s"] = round(time.perf_counter() - t2, 3)
metrics["asr_text"] = asr_text
metrics["asr_language"] = getattr(info, "language", "en")
metrics["wav_sr"] = sr

import urllib.request
t3 = time.perf_counter()
body = json.dumps({
  "model": "llama3.2:3b",
  "messages": [{"role":"user","content": f"The user said: {asr_text}. Reply with exactly: VOICE_PROBE_OK"}],
  "stream": False
}).encode()
req = urllib.request.Request("http://127.0.0.1:11435/api/chat", data=body, headers={"Content-Type":"application/json"})
with urllib.request.urlopen(req, timeout=120) as resp:
    data = json.loads(resp.read().decode())
metrics["infer_s"] = round(time.perf_counter() - t3, 3)
reply = data.get("message",{}).get("content","").strip()
metrics["infer_reply"] = reply

t4 = time.perf_counter()
reply_wav = out / "reply.wav"
with wave.open(str(reply_wav), "wb") as w:
    v.synthesize_wav(reply or "VOICE PROBE OK", w)
metrics["tts_reply_s"] = round(time.perf_counter() - t4, 3)
metrics["total_excl_model_load_s"] = round(metrics["asr_s"] + metrics["infer_s"] + metrics["tts_reply_s"], 3)
metrics["ttfa_proxy_s"] = metrics["tts_reply_s"]  # first synthesized audio after infer
metrics["ok"] = "VOICE_PROBE_OK" in reply.upper().replace(" ", "")
metrics["note"] = "PCM numpy path (av.open metadata_errors broken); synthetic mic; no speaker hardware RTT"
(out / "metrics.json").write_text(json.dumps(metrics, indent=2), encoding="utf-8")
print(json.dumps(metrics, indent=2))
