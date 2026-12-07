# Cuneiform data schema

This directory contains reusable, static JSON datasets for the Echoes of Antiquity learning tools.

## Files

- `sumerian-signs.json`: one record per Unicode cuneiform sign.
- `sumerian-words.json`: lexical entries; each entry links to one or more sign IDs.
- `sources.json`: shared bibliography and digital-source catalogue.

## Sign record fields

- `id`: Unicode code point in uppercase form, e.g. `U+1202D`.
- `unicode`: the actual Unicode character.
- `names.unicode`: official Unicode character name; use `null` until checked against the Unicode chart. Never infer the official name from a conventional scholarly designation.
- `names.conventional`: scholarly sign designations; do not confuse these with Unicode names.
- `readings`: documented sign values. Each reading has an `id`, `form`, `language`, `type`, `meanings`, `source_ids`, `status`, and optional `note`.
- `functions`: sign functions such as logogram, determinative, or syllabogram, with supporting source IDs.
- `attestations`: optional text examples, each with a form, context, document, period, source IDs, and evidence status.
- `verification.status`: overall evidence status for the record.
- `verification.notes`: limitations, unresolved issues, and contextual cautions.
- `source_ids`: source catalogue entries relevant to the record.

## Controlled values

### Reading types

Use the narrowest supported classification:

- `logographic`
- `syllabic`
- `phonetic`
- `determinative` (only when the data model records it as a reading-like value; normally use `functions`)
- `unclassified` (temporary import state; must remain provisional)

Do not classify a lexical translation equivalent as a phonetic reading. Akkadian equivalents documented in bilingual lexical lists require explicit qualification and specific supporting sources.

### Verification statuses

- `verified`: every retained claim has specific, traceable evidence.
- `partially_verified`: core claims are supported, but some secondary claims or attestations remain provisional.
- `provisional`: starter data or imported claims have not yet received source-level verification.
- `needs_review`: evidence is insufficient or a significant ambiguity remains.
- `conflicting_evidence`: credible sources directly disagree.

A valid JSON record is not automatically an academically verified record.

## Source references

Use stable `source_id` values from `sources.json`. A source should be linked only to the claims it directly supports. Prefer entry IDs, page numbers, tablet identifiers, and direct URLs over generic homepages. Do not invent publication years or access dates.

## Migration and compatibility

The shared `assets/js/cuneiform-learning.js` loader exposes legacy display properties (`name`, `readings`, `glosses`, `note`, `record_status`) so existing learning experiences can continue to work while the canonical JSON schema evolves. New code should prefer the normalized fields.

## Editorial rule

Meanings belong to lexical readings or entries, not automatically to the graphic sign as a whole. Preserve language, grammatical, historical, and textual context. Empty evidence fields are preferable to invented certainty.
