GitHub branch and prompt-logging conventions: [`docs/art-prompts/README.md`](../README.md).

# Antigravity Portrait Generation Spec — S3 Wave 2 Portraits (3 portraits)

**Handoff for Antigravity**

- Commit portraits to branch `art/s3-wave2-portraits` (branched from latest `origin/main`). Never push to `main` and never merge — unless the user explicitly enables direct pushes.
- Save each file to `public/images/figures/<id>.jpg` using the exact filenames below.
- Log every verbatim prompt in `docs/art-prompts/portraits/s3-wave2-prompts-log.md`.
- Match the unified neutral documentary Hong Kong manhua (`港漫`) ink-wash style already used across all 28 S3 portraits on `main` ([`s3-portraits-spec.md`](./s3-portraits-spec.md)).

## Technical contract

- **Size:** `480×600` px, 4:5 vertical portrait
- **Format:** RGB baseline JPEG, quality ~90 (`progressive=False`)
- **Path:** `public/images/figures/<id>.jpg`
- **Strictly zero text, watermarks, borders, stars, military rank emblems, party badges, flags, or lapel pins.** Neutral textbook documentary tone.

## S3 Wave 2 Event-to-Figure table

| S3 Major Event / Strip | New figures in this spec | Visual job |
| --- | --- | --- |
| 早期中華人民共和國建設與韓戰 (`founding-socialism-1949`, `foreign-policy-1950-2`, `founding-socialism-1954`) | 朱德 | Seasoned elder PRC marshal/statesman — distinct from `mao-zedong-prc`, `zhou-enlai`, `liu-shaoqi` |
| 1972 年尼克遜訪華與中美建交 (`foreign-policy-1972`, `international-role-1979`) | 尼克遜, 基辛格 | 1970s US President vs bespectacled diplomatic adviser — unmistakably distinct Western documentary silhouettes |

## Shared Art Style (Apply to Every Portrait)

- **Style:** Traditional Hong Kong manhua (港漫) historical comic illustration — bold, crisp black ink brushwork linework with expressive hatching, dramatic ink-wash shading, and a muted painterly historical colour palette (warm parchment, slate blue, charcoal grey, muted olive, subdued navy, ochre).
- **Framing:** Head-and-shoulders to chest-up three-quarter portrait, centred with clear headroom, facing slightly left or right.
- **Background:** Simple atmospheric painterly backdrop matching the mid-to-late 20th-century era (misty Beijing hall facade, crisp diplomatic reception room haze) — uncluttered so the silhouette reads clearly at thumbnail size.
- **Strict Rules:**
  - **NO text, NO Chinese characters, NO English labels, NO watermarks, NO borders, NO frames.**
  - **NO flags, NO five-pointed stars, NO party emblems, NO military rank badges, NO lapel pins, NO propaganda sunbeams or glowing haloes.**
  - Keep every portrait balanced, respectful, documentary, and classroom-safe.
  - Keep each figure a **single solo portrait**.

---

## Batch 1: 共和國外交與早期領導人 (Early PRC & Sino-US Diplomacy) — 3 portraits

| # | Filename | Name (zh-HK / EN) | Visual & Costume Cues |
| --- | --- | --- | --- |
| 1 | `zhu-de.jpg` | 朱德 / Zhu De | Seasoned elder PRC commander & statesman (60s–70s), broad solid humble square face, deep steady calm eyes, short cropped grey-black hair, completely clean-shaven, plain buttoned muted olive-grey high-collared tunic (**zero stars, zero cap badge, zero rank insignia, zero lapel pin**). Quiet soft-lit Beijing stone hall facade backdrop. Distinct from `mao-zedong-prc` (fuller iconic parted hair, pale grey tunic), `zhou-enlai` (leaner sharp brows, dark charcoal tunic), and `liu-shaoqi` (narrower silver-white hair). |
| 2 | `richard-nixon.jpg` | 尼克遜 / Richard Nixon | Early-1970s US President (late 50s), distinctive prominent jaw and pronounced brow ridge, dark slicked-back hair receding slightly at temples, completely clean-shaven, classic early-1970s tailored dark navy-charcoal wool business suit, pale crisp dress shirt, and plain muted slate-blue silk tie (**zero flag pin, zero lapel badge, zero text**). Muted warm-grey Beijing diplomatic reception haze. Distinct from `henry-kissinger` (wider horn-rimmed spectacles, curlier light-brown-grey hair) and `murray-maclehose` (taller lean British governor features). |
| 3 | `henry-kissinger.jpg` | 基辛格 / Henry Kissinger | Early-1970s US National Security Adviser & diplomat (late 40s–50s), rounder composed scholarly face, thick dark tortoiseshell/horn-rimmed eyeglasses, wavy salt-and-pepper brown-grey hair, completely clean-shaven, tailored charcoal-brown wool Western business suit, crisp pale shirt, and plain muted burgundy-grey tie (**zero lapel pin, zero flag badge, zero text**). Soft neutral slate-and-parchment conference room haze. Distinct from `richard-nixon` (sharper prominent jaw, no spectacles) and `deng-xiaoping` (petite elderly Chinese leader). |
