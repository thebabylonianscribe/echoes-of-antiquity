import json
from pathlib import Path

INPUT_PATH = Path("sumerian-signs_2.json")
OUTPUT_PATH = Path("sumerian-signs.normalized.json")

ALLOWED_READING_TYPES = {
    "logographic",
    "syllabic",
    "phonetic",
    "determinative",
    "unclassified",
}

ALLOWED_STATUSES = {
    "verified",
    "partially_verified",
    "provisional",
    "needs_review",
    "conflicting_evidence",
}


def normalize_entry(entry: dict) -> dict:
    sign_id = str(entry.get("id", "")).strip().upper()
    unicode_char = str(entry.get("unicode", "")).strip()

    names_in = entry.get("names") or {}
    conventional = [
        str(x).strip()
        for x in (names_in.get("conventional") or [])
        if str(x).strip()
    ]
    names = {
        "unicode": names_in.get("unicode") if names_in.get("unicode") else None,
        "conventional": conventional,
    }

    readings_out = []
    for idx, r in enumerate(entry.get("readings") or [], start=1):
        r_type = r.get("type", "unclassified")
        if r_type not in ALLOWED_READING_TYPES:
            r_type = "unclassified"

        r_status = r.get("status", "provisional")
        if r_status not in ALLOWED_STATUSES:
            r_status = "provisional"

        r_id = str(r.get("id") or f"r{idx}").strip()
        if not r_id.startswith(f"{sign_id}-"):
            r_id = f"{sign_id}-{r_id}"

        reading_obj = {
            "id": r_id,
            "form": str(r.get("form", "")).strip(),
            "language": str(r.get("language") or "Sumerian").strip(),
            "type": r_type,
            "meanings": [str(m).strip() for m in (r.get("meanings") or []) if str(m).strip()],
            "source_ids": [str(s).strip() for s in (r.get("source_ids") or []) if str(s).strip()],
            "status": r_status,
        }
        if r.get("note"):
            reading_obj["note"] = str(r["note"]).strip()

        readings_out.append(reading_obj)

    functions_out = []
    for fn in entry.get("functions") or []:
        functions_out.append({
            "type": str(fn.get("type", "")).strip(),
            "description": str(fn.get("description", "")).strip(),
            "source_ids": [str(s).strip() for s in (fn.get("source_ids") or []) if str(s).strip()],
        })

    attestations_out = []
    for att in entry.get("attestations") or []:
        att_status = att.get("status", "provisional")
        if att_status not in ALLOWED_STATUSES:
            att_status = "provisional"

        att_obj = {
            "form": str(att.get("form", "")).strip(),
            "context": str(att.get("context", "")).strip(),
            "text_or_document": str(att.get("text_or_document", "")).strip(),
            "period": str(att.get("period", "")).strip(),
            "source_ids": [str(s).strip() for s in (att.get("source_ids") or []) if str(s).strip()],
            "status": att_status,
        }
        if att.get("translation"):
            att_obj["translation"] = str(att["translation"]).strip()
        if att.get("note"):
            att_obj["note"] = str(att["note"]).strip()

        attestations_out.append(att_obj)

    ver_in = entry.get("verification") or {}
    ver_status = ver_in.get("status", "provisional")
    if ver_status not in ALLOWED_STATUSES:
        ver_status = "provisional"

    notes = [str(n).strip() for n in (ver_in.get("notes") or []) if str(n).strip()]

    sources_out = []
    seen_source_ids = set()
    for src in entry.get("sources") or []:
        sid = str(src.get("source_id", "")).strip()
        if sid and sid not in seen_source_ids:
            seen_source_ids.add(sid)
            sources_out.append(src)

    top_source_ids = []
    for sid in (entry.get("source_ids") or []):
        s_clean = str(sid).strip()
        if s_clean and s_clean not in top_source_ids:
            top_source_ids.append(s_clean)

    normalized = {
        "id": sign_id,
        "unicode": unicode_char,
        "names": names,
        "readings": readings_out,
        "functions": functions_out,
        "attestations": attestations_out,
        "verification": {
            "status": ver_status,
            "notes": notes,
        },
        "source_ids": top_source_ids,
        "comparative_equivalents": entry.get("comparative_equivalents") or [],
        "sources": sources_out,
    }
    return normalized


def main():
    raw = json.loads(INPUT_PATH.read_text(encoding="utf-8"))
    if not isinstance(raw, list):
        raise ValueError("O arquivo de entrada precisa ser uma lista JSON de signos.")

    deduped = {}
    for item in raw:
        norm = normalize_entry(item)
        if not norm["id"] or not norm["unicode"]:
            raise ValueError(f"Entrada inválida sem id ou unicode: {item}")
        deduped[norm["id"]] = norm

    ordered = [deduped[k] for k in sorted(deduped.keys())]
    OUTPUT_PATH.write_text(
        json.dumps(ordered, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Normalizados {len(ordered)} signos em {OUTPUT_PATH}")


if __name__ == "__main__":
    main()