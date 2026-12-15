# Technical specification — Sumerian Cuneiform Explorer MVP

**Project:** Echoes of Antiquity  
**Release:** Prototype 0.1  
**Primary audience:** curious learners, students and readers encountering Sumerian cuneiform for the first time  
**Interface language:** English (initial launch)  
**Initial language coverage:** Sumerian only

## 1. Product definition

A free, static, browser-based reference tool for looking up a small, curated set of Sumerian cuneiform signs, their common transliterations and introductory English glosses. It is a lookup and learning aid, not an automatic translator of sentences or tablet photographs.

## 2. MVP scope

### Included
- Search by Sumerian lemma or transliteration to find associated sign records.
- Search by Unicode cuneiform character, sign name or reading to find sign records and English glosses.
- Academic spellings retained in displayed records; tolerant search accepts simplified variants where normalization is safe (e.g. š/sh and ĝ/g).
- Display Unicode sign, sign ID/code point, conventional name, readings, glosses, contextual note and record status.
- Responsive editorial interface, keyboard-accessible native controls, clear empty/error states.
- JSON data files served statically; all lookup runs in the browser.

### Explicitly excluded from MVP
- Automatic translation of complete Sumerian sentences or literary passages.
- OCR / photo recognition / transliteration from tablet images.
- Claims of exhaustive sign inventory or complete Sumerian dictionary.
- Akkadian or other cuneiform languages.
- User accounts, saved history, API/backend, paid APIs, AI-generated interpretations.

## 3. User journeys

1. **Transliteration → signs:** enter a lemma or reading (e.g. `dingir`); see the linked sign, readings and glosses.
2. **Signs → English:** paste a Unicode sign or search its name/reading; see sign identity and introductory glosses.
3. **No result:** receive a helpful empty state with example searches; no fabricated match.

## 4. Information architecture

- `/` — editorial homepage and entry point to the tool.
- `/transliterator/` — Sumerian transliteration-to-cuneiform lookup.
- `/learn/` — introductory educational material.
- `/about/` — editorial method and limitations.
- `/data/sumerian-signs.json` — sign records.
- `/data/sumerian-words.json` — word/lemma records.

## 5. Data model

### Sign record

| Field | Type | Meaning |
|---|---|---|
| `id` | string | Unicode code point identifier, e.g. `U+1202D` |
| `unicode` | string | Actual Unicode character |
| `name` | string | Conventional sign name / label |
| `readings` | string[] | Reading values represented by this record |
| `language` | string | Language scope; currently `Sumerian` |
| `glosses` | string[] | Introductory English glosses, not context-free translations |
| `note` | string | Caveat or contextual information |
| `record_status` | string | Editorial/review status |
| `source_note` | string | Provenance note; expand to formal citations before public scholarly use |

### Word record

| Field | Type | Meaning |
|---|---|---|
| `lemma` | string | Display form |
| `normalized` | string | Search key |
| `readings` | string[] | Searchable readings |
| `glosses` | string[] | Introductory English glosses |
| `sign_ids` | string[] | Related sign IDs |
| `note` | string | Contextual caveat |

## 6. Search and normalization

- Matching is client-side and case-insensitive.
- Unicode combining marks are stripped for the search key only; original academic spelling remains in the source data and display.
- Search aliases include `š`/`sh` and `ĝ`/`g` for an approachable first pass. These are conveniences, not a claim that the forms are linguistically identical in every scholarly convention.
- Search must not silently rewrite stored data or imply that ASCII spelling is the preferred scholarly form.
- Exact sign character matching is supported in the sign-to-English mode.

## 7. Architecture and deployment

- **Generator:** Jekyll 4.x.
- **Frontend:** semantic HTML, CSS and vanilla JavaScript; no runtime framework.
- **Data:** version-controlled JSON files.
- **Hosting:** GitHub repository + Cloudflare Pages static build (free tiers subject to provider terms/limits).
- **Build:** `jekyll build`; output directory `_site`.
- **Dependencies:** Jekyll only; Google Fonts is optional and should have system fallbacks. Consider self-hosting fonts if privacy/performance policy requires it.
- **No server-side processing:** queries run entirely in the visitor's browser.

## 8. Editorial, provenance and licensing requirements

The prototype records are explicitly marked as starter records and must be treated as unverified for scholarly reuse. Before expanding or advertising the database as authoritative:

1. Verify every sign name, reading, lexical value and gloss against specialist references.
2. Record a specific source per assertion where possible (edition/dictionary entry, stable URL, access date, page or lemma identifier).
3. Review the terms and licensing of each dataset before copying, adapting or redistributing it. Public availability does not automatically grant republication rights.
4. Keep Unicode character identity separate from lexical interpretation; Unicode charts establish encoded characters, not the full linguistic value of a sign.
5. Provide attribution and license notices exactly as required by each source.

Potential research starting points (not blanket permission to reuse data): CDLI (https://cdli.mpiwg-berlin.mpg.de/), ePSD2 (https://oracc.museum.upenn.edu/epsd2/), Unicode Cuneiform chart (https://www.unicode.org/charts/). Check current terms and the specific data files before reuse.

## 9. Non-functional requirements

- Mobile-first responsive layout.
- No third-party API required for core lookup.
- Accessible labels, visible focus, keyboard-operable buttons and status text.
- Graceful message if JSON cannot load or JavaScript is disabled.
- SEO: unique page titles/descriptions; useful editorial content; no mass-generated thin sign pages in this MVP.
- Performance: small JSON dataset and no client-side framework.

## 10. Acceptance criteria

- Homepage links to the tool and learning section.
- Tool loads the JSON datasets without a backend.
- `dingir`, `DINGIR`, `an`, `ki` and `lugal` return the expected starter records in transliteration mode.
- Pasting `𒀭` in sign mode returns the AN/DINGIR record.
- `sh`/`š` and `g`/`ĝ` normalization is applied only to search.
- Empty query and no-match states are clear and non-misleading.
- Layout remains usable at mobile widths.
- UI labels the dataset as introductory and warns that it is not sentence translation.

## 11. Roadmap after prototype

1. Scholarly audit of each starter record and add source-level citations.
2. Agree a data license and contribution policy before importing any external dataset.
3. Expand in batches (e.g. 25–50 reviewed records), with automated schema validation.
4. Add individual sign reference pages only when each page has original, sourced explanatory value.
5. Add analytics only after a privacy-conscious measurement decision; do not make analytics a dependency of the tool.
6. Consider broader articles, teaching resources and clearly disclosed relevant affiliate links only after the core tool is useful and trustworthy.

## 12. Known prototype limitations

- The initial sample is deliberately tiny and its records carry a review warning. Do not describe it as a validated lexicon.
- Current query matching is substring-based and intentionally simple; it is not morphological analysis, lemmatization or transliteration parsing.
- `baseurl` must match the repository path for project sites (for example `/ancient-world`) and be blank for a `username.github.io` repository. Asset links use Jekyll `relative_url`; the translator reads the generated `SITE_BASEURL` value for JSON requests.
- Font rendering of cuneiform depends on installed/browser fonts. Test on target platforms and bundle a properly licensed font if needed.
