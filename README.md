# Eldor web

Webový projekt pro ELDOR.

## Katalog produktů

Katalog na `/produkty/` se generuje z exportu zásob. Zveřejní pouze položky s kladným aktuálním množstvím a posledním příjmem nejvýše tři roky starým. Výchozí ceníková cena je cena bez DPH; cena s DPH se počítá sazbou 21 %.

Aktualizace dat:

```powershell
python scripts/generate_catalog.py "C:\cesta\k\Zasoba.xlsx"
```

Skript vyžaduje Python a balíček `openpyxl`.
