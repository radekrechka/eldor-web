"use client";

import catalogData from "@/data/products.json";
import { FormEvent, useMemo, useState } from "react";
import styles from "./ProductCatalog.module.css";

type Product = {
  id: number;
  name: string;
  quantity: number;
  price: number | null;
  barcode: string;
  catalog: string;
  unit: string;
  received: string;
};

type CatalogData = {
  generatedAt: string;
  cutoff: string;
  vatRate: number;
  units: string[];
  products: Product[];
};

const catalog = catalogData as CatalogData;
const PAGE_SIZE = 40;
const currency = new Intl.NumberFormat("cs-CZ", { style: "currency", currency: "CZK", minimumFractionDigits: 2 });
const quantityFormat = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 4 });
const dateFormat = new Intl.DateTimeFormat("cs-CZ", { day: "numeric", month: "numeric", year: "numeric" });
const collator = new Intl.Collator("cs", { sensitivity: "base", numeric: true });

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("cs");
}

function stockMatches(quantity: number, filter: string) {
  if (!filter) return true;
  if (filter === "1-5") return quantity >= 1 && quantity <= 5;
  if (filter === "6-20") return quantity >= 6 && quantity <= 20;
  return quantity >= 21;
}

function pageNumbers(page: number, totalPages: number) {
  return Array.from(new Set([1, totalPages, page - 2, page - 1, page, page + 1, page + 2]))
    .filter((number) => number >= 1 && number <= totalPages)
    .sort((a, b) => a - b);
}

export function ProductCatalog() {
  const [query, setQuery] = useState("");
  const [unit, setUnit] = useState("");
  const [stock, setStock] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [sort, setSort] = useState("name-asc");
  const [page, setPage] = useState(1);

  const searchableProducts = useMemo(() => catalog.products.map((product) => ({
    ...product,
    searchText: normalize([product.name, product.catalog, product.barcode].join(" ")),
  })), []);

  const filtered = useMemo(() => {
    const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
    const min = priceMin === "" ? null : Number(priceMin);
    const max = priceMax === "" ? null : Number(priceMax);
    const result = searchableProducts.filter((product) => {
      if (terms.length && !terms.every((term) => product.searchText.includes(term))) return false;
      if (unit && product.unit.toLocaleLowerCase("cs") !== unit.toLocaleLowerCase("cs")) return false;
      if (!stockMatches(product.quantity, stock)) return false;
      if (min !== null && (product.price === null || product.price < min)) return false;
      if (max !== null && (product.price === null || product.price > max)) return false;
      return true;
    });

    result.sort((a, b) => {
      if (sort === "name-desc") return collator.compare(b.name, a.name);
      if (sort === "price-asc") return (a.price ?? Infinity) - (b.price ?? Infinity) || collator.compare(a.name, b.name);
      if (sort === "price-desc") return (b.price ?? -Infinity) - (a.price ?? -Infinity) || collator.compare(a.name, b.name);
      if (sort === "stock-desc") return b.quantity - a.quantity || collator.compare(a.name, b.name);
      if (sort === "received-desc") return b.received.localeCompare(a.received) || collator.compare(a.name, b.name);
      return collator.compare(a.name, b.name);
    });
    return result;
  }, [priceMax, priceMin, query, searchableProducts, sort, stock, unit]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const first = filtered.length ? (safePage - 1) * PAGE_SIZE + 1 : 0;
  const last = Math.min(safePage * PAGE_SIZE, filtered.length);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function reset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(""); setUnit(""); setStock(""); setPriceMin(""); setPriceMax(""); setPage(1);
  }

  return (
    <section className={styles.catalog} aria-labelledby="catalog-title">
      <div className="section-shell">
        <div className={styles.heading}>
          <div><h2 id="catalog-title">Katalog zboží</h2><p>Načteny jsou pouze položky skladem s příjmem za poslední 3 roky.</p></div>
          <div className={styles.updateChip}>Aktualizováno {dateFormat.format(new Date(catalog.generatedAt))}</div>
        </div>

        <form className={styles.filters} role="search" onReset={reset}>
          <label className={`${styles.field} ${styles.searchField}`}><span>Hledat zboží</span><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} type="search" placeholder="Název, katalogové číslo nebo EAN" /></label>
          <label className={styles.field}><span>Jednotka</span><select value={unit} onChange={(event) => { setUnit(event.target.value); setPage(1); }}><option value="">Všechny jednotky</option>{catalog.units.map((value) => <option key={value} value={value}>{value}</option>)}</select></label>
          <label className={styles.field}><span>Množství skladem</span><select value={stock} onChange={(event) => { setStock(event.target.value); setPage(1); }}><option value="">Jakékoliv</option><option value="1-5">1 až 5</option><option value="6-20">6 až 20</option><option value="21+">21 a více</option></select></label>
          <div className={styles.field}><span>Cena bez DPH</span><div className={styles.priceFields}><input value={priceMin} onChange={(event) => { setPriceMin(event.target.value); setPage(1); }} type="number" min="0" step="1" placeholder="Od Kč" aria-label="Minimální cena bez DPH" /><input value={priceMax} onChange={(event) => { setPriceMax(event.target.value); setPage(1); }} type="number" min="0" step="1" placeholder="Do Kč" aria-label="Maximální cena bez DPH" /></div></div>
          <button className={styles.reset} type="reset">Zrušit filtry</button>
        </form>

        <div className={styles.toolbar}>
          <p aria-live="polite">{filtered.length ? `Zobrazuji ${quantityFormat.format(first)}–${quantityFormat.format(last)} z ${quantityFormat.format(filtered.length)} produktů` : "Nebyly nalezeny žádné produkty"}</p>
          <label className={styles.sort}><span>Řazení</span><select value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }}><option value="name-asc">Název A–Z</option><option value="name-desc">Název Z–A</option><option value="price-asc">Cena od nejnižší</option><option value="price-desc">Cena od nejvyšší</option><option value="stock-desc">Nejvíce skladem</option><option value="received-desc">Nejnovější příjem</option></select></label>
        </div>

        <div className={styles.list}>
          <div className={styles.listHead}><span>Název</span><span className={styles.codeColumn}>Katalog</span><span>Dostupnost</span><span>Cena</span></div>
          {visible.length ? visible.map((product) => (
            <article className={styles.row} key={product.id}>
              <div className={styles.main}><h3>{product.name}</h3><div className={styles.meta}>{product.barcode && <span>EAN: {product.barcode}</span>}<span>Poslední příjem: {dateFormat.format(new Date(`${product.received}T00:00:00`))}</span></div></div>
              <div className={`${styles.code} ${styles.codeColumn}`}>{product.catalog || "—"}</div>
              <div className={styles.stock}>{quantityFormat.format(product.quantity)} {product.unit}</div>
              <div className={styles.price}>{product.price === null ? <div>Cena na dotaz</div> : <><div>Bez DPH: {currency.format(product.price)}</div><strong>S DPH: {currency.format(product.price * (1 + catalog.vatRate))}</strong></>}</div>
            </article>
          )) : <div className={styles.empty}>Zkuste upravit hledaný výraz nebo zrušit některý filtr.</div>}
        </div>

        {totalPages > 1 && <nav className={styles.pagination} aria-label="Stránkování katalogu"><button type="button" disabled={safePage === 1} onClick={() => setPage(safePage - 1)} aria-label="Předchozí strana">‹</button>{pageNumbers(safePage, totalPages).map((number, index, numbers) => <span key={number}>{index > 0 && number - numbers[index - 1] > 1 && <i>…</i>}<button type="button" aria-current={number === safePage ? "page" : undefined} onClick={() => setPage(number)} aria-label={`Strana ${number}`}>{number}</button></span>)}<button type="button" disabled={safePage === totalPages} onClick={() => setPage(safePage + 1)} aria-label="Další strana">›</button></nav>}
        <p className={styles.note}>Ceny jsou orientační a mohou se změnit. Cena s DPH je vypočtena se sazbou 21 %. Pro potvrzení dostupnosti nebo objednávku nás kontaktujte.</p>
      </div>
    </section>
  );
}
