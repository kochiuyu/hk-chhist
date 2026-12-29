# S1 Wave 4 Comic Panels — Prompt Log (WIP: 3/60)

- **Specs:** 12 Wave 4 specs under `docs/art-prompts/comics/` (`#42 muye-jiangziya` through `#53 libai-dufu-tang-poetry`, 60 panels total)
- **Branch:** `art/s1-wave4-comics` (branched from `origin/main` `ade5fe2`, after PR #43 merged all 22 Wave 4 portraits)
- **Date (HKT):** `2026-12-29` (UTC+8)
- **Output Path:** `public/images/comics/<slug>/panel-01.jpg` … `panel-05.jpg` (`1152×864` px, 4:3 baseline RGB JPEG, quality `90`, `progressive=False`)
- **Generator / Model:** Antigravity `generate_image` (`AspectRatio: "4:3"`, image-conditioned with canonical portraits in `public/images/figures/<id>.jpg`)
- **Post-Processing:** Python Pillow — `ImageOps.fit(img.convert("RGB"), (1152, 864), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))`, saved as baseline JPEG (`quality=90, optimize=True, progressive=False`).
- **Status:** Paused at `3/60` (`muye-jiangziya` P1–P2 hit `gemini-nano-banana-3` quota limit; retry after `~2026-12-30 00:54 HKT` / `2026-12-29 16:54 UTC`).

---

## #42 `muye-jiangziya` — 牧野之戰與姜太公輔周（約公元前 1046 年） (3/5 WIP)

### 1. `public/images/comics/muye-jiangziya/panel-03.jpg` — 聯軍東進 / Allies march east
- **Filename:** `muye-jiangziya/panel-03.jpg`
- **Date (HKT):** `2026-12-29 21:50 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/king-wu-zhou.jpg`, `public/images/figures/jiang-ziya.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match both named figures exactly to their reference portraits: on the LEFT, King Wu of Zhou (resolute middle-aged king, full dark beard, bronze-era helmet, navy-and-bronze armour, deep crimson cloak); on the RIGHT, elderly Jiang Ziya (70s, long flowing white beard, pale archaic cloth cap, ivory-and-slate robes, plain wooden baton). They look unmistakably distinct in age, beard, headgear, and palette. Staging: Centre midground between them, an archaic allied army column crossing a shallow wide river with completely blank cloth banners and varied unnamed allied warriors of different dress and faces. Leave the top 0–18% strip as open dawn sky and pale river mist with zero heads or tall spears crowding the top corners; keep both named heads in the middle band (y 22–72%) with quiet lower margins at bottom-left and bottom-right. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames; all banners blank. Classroom-safe.
```

### 2. `public/images/comics/muye-jiangziya/panel-04.jpg` — 牧野之戰 / Battle of Muye
- **Filename:** `muye-jiangziya/panel-04.jpg`
- **Date (HKT):** `2026-12-29 21:50 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/king-wu-zhou.jpg`, `public/images/figures/king-zhou-shang.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match both named figures exactly to their reference portraits: on the LEFT, King Wu of Zhou (resolute, bronze-era helmet, navy-and-bronze armour, crimson cloak) leading advancing Zhou ranks and bronze-era chariots; on the RIGHT, King Zhou of Shang (heavy square face, tall ornate bronze-era ceremonial crown, crimson-and-bronze robes) looking stunned as his Shang lines waver in dawn battlefield mist and drifting smoke. Keep both faces unmistakably distinct. Classroom-safe depiction of the Battle of Muye: torn blank cloth banners, smoke, dust, spears lowered or raised, zero blood and zero graphic gore. Leave the top 0–18% strip as open dawn sky and mist with zero named heads in the top corners; keep both named heads in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames; all banners blank.
```

### 3. `public/images/comics/muye-jiangziya/panel-05.jpg` — 克商後分封 / Grants after the conquest
- **Filename:** `muye-jiangziya/panel-05.jpg`
- **Date (HKT):** `2026-12-29 21:50 HKT`
- **Model / Settings:** Antigravity `generate_image` (`AspectRatio: "4:3"`) → Pillow `1152×864` baseline RGB JPG (`quality=90`)
- **Reference Portrait(s):** `public/images/figures/king-wu-zhou.jpg`, `public/images/figures/jiang-ziya.jpg`
- **Verbatim Prompt:**
```text
Traditional Hong Kong manhua (港漫) historical comic illustration, wide 4:3 panel: bold crisp black ink brushwork linework, expressive hatching, dramatic ink-wash shading, muted historical palette (warm parchment, slate blue, ochre, deep crimson, bronze, muted jade). Match both named figures exactly to their reference portraits: on the LEFT, King Wu of Zhou in a quieter royal court moment (bronze-era helmet or Zhou royal cap matching his face and full dark beard, navy-and-bronze trim with crimson cloak) presenting a completely blank uncarved wooden/jade investiture tablet; on the RIGHT, elderly Jiang Ziya (70s, long flowing white beard, pale archaic cloth cap, ivory-and-slate robes) bowing slightly to receive the blank tablet. Quiet varied unnamed newly granted Zhou lords wait behind them against distant misty eastern coastal hills suggesting Qi (unlabelled). Leave the top 0–18% strip as open pale misty sky and calm hall upper band with zero named heads in the top corners; keep both named heads in the middle band (y 22–72%) with quiet lower margins. COMPLETELY TEXT-FREE: STRICTLY NO text, NO Chinese characters, NO English letters, NO speech bubbles, NO narration boxes, NO captions, NO watermarks, NO borders, NO panel frames; tablets and banners completely blank. Classroom-safe.
```
