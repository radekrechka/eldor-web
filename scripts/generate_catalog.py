from __future__ import annotations

from datetime import date, datetime
from pathlib import Path
import json
import math
import sys

import openpyxl

if len(sys.argv) != 2:
    raise SystemExit("Použití: python scripts/generate_catalog.py cesta/k/Zasoba.xlsx")

source = Path(sys.argv[1])
output = Path(__file__).resolve().parents[1] / "src/data/products.json"
today = date.today()
try:
    cutoff = today.replace(year=today.year - 3)
except ValueError:
    cutoff = today.replace(year=today.year - 3, day=28)

def as_date(value):
    if isinstance(value, datetime): return value.date()
    if isinstance(value, date): return value
    if isinstance(value, str) and value:
        try: return datetime.fromisoformat(value).date()
        except ValueError: return None
    return None

def number(value):
    try: result = float(value)
    except (TypeError, ValueError): return None
    if not math.isfinite(result): return None
    return int(result) if result.is_integer() else round(result, 4)

workbook = openpyxl.load_workbook(source, read_only=True, data_only=True)
rows = workbook.active.iter_rows(values_only=True)
headers = next(rows)
columns = {name: index for index, name in enumerate(headers)}
required = ["Název", "Aktuální množství", "Výchozí ceníková cena", "Čárový kód", "Katalog", "Hlavní jednotka", "Datum posledního příjmu"]
missing = [name for name in required if name not in columns]
if missing: raise RuntimeError(f"V ceníku chybí sloupce: {', '.join(missing)}")

products = []
scanned = 0
for excel_row, row in enumerate(rows, start=2):
    scanned += 1
    quantity = number(row[columns["Aktuální množství"]])
    received = as_date(row[columns["Datum posledního příjmu"]])
    if quantity is None or quantity <= 0 or received is None or received < cutoff: continue
    name = str(row[columns["Název"]] or "").strip()
    if not name: continue
    unit = str(row[columns["Hlavní jednotka"]] or "").strip()
    if unit.casefold() == "ks": unit = "ks"
    products.append({"id": excel_row, "name": name, "quantity": quantity, "price": number(row[columns["Výchozí ceníková cena"]]), "barcode": str(row[columns["Čárový kód"]] or "").strip(), "catalog": str(row[columns["Katalog"]] or "").strip(), "unit": unit, "received": received.isoformat()})

products.sort(key=lambda product: product["name"].casefold())
payload = {"generatedAt": datetime.fromtimestamp(source.stat().st_mtime).isoformat(timespec="seconds"), "cutoff": cutoff.isoformat(), "vatRate": 0.21, "sourceRows": scanned, "units": sorted({product["unit"] for product in products if product["unit"]}, key=str.casefold), "products": products}
output.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(f"Vygenerováno {len(products)} produktů do {output}")
