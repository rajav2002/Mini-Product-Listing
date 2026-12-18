'use client';

import { useEffect, useState } from 'react';
import { useFilters } from '../lib/filters';

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
const emptyForm = { name: '', category: '', price: '' };

export default function Home() {
  const { search, category, setSearch, setCategory, clearFilters } = useFilters();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [notice, setNotice] = useState('');
  const [sort, setSort] = useState('newest');

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch('/api/products', { signal: controller.signal });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        if (!controller.signal.aborted) setProducts(data);
      } catch (error) {
        if (!controller.signal.aborted) setLoadError(error.message || 'Could not load products.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [attempt]);

  const categories = [...new Set(products.map((product) => product.category))].sort();
  const query = search.trim().toLowerCase();
  const visible = products.filter((product) =>
    product.name.toLowerCase().includes(query) && (!category || product.category === category),
  );
  if (sort === 'low') visible.sort((a, b) => Number(a.price) - Number(b.price));
  if (sort === 'high') visible.sort((a, b) => Number(b.price) - Number(a.price));

  async function addProduct(event) {
    event.preventDefault();
    setSaving(true);
    setSaveError('');
    setNotice('');
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setProducts((current) => [data, ...current]);
      clearFilters();
      setSort('newest');
      setForm(emptyForm);
      setNotice(`Added ${data.name} to the catalog.`);
    } catch (error) {
      setSaveError(error.message || 'Could not save the product.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <header className="bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-teal-300 uppercase">Inventory workspace</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">Product catalog</h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">Browse the inventory or add a product to the list.</p>
        </div>
      </header>
      <main className="mx-auto grid max-w-6xl items-start gap-6 px-5 py-7 sm:px-8 lg:grid-cols-[1fr_320px]">
        <section aria-labelledby="list-title" className="panel min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="list-title" className="text-xl font-semibold">All products</h2>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-900" aria-live="polite">{loading || loadError ? 'Catalog' : `${visible.length} of ${products.length} products`}</span>
          </div>
          <div className="my-5 grid gap-3 sm:grid-cols-[1.35fr_1fr_1fr]">
            <label className="label">Search<input className="field" type="search" placeholder="Product name" value={search} onChange={(e) => setSearch(e.target.value)} /></label>
            <div className="label"><label htmlFor="category-filter">Category</label><select id="category-filter" className="field" value={category} onChange={(e) => setCategory(e.target.value)}><option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></div>
            <div className="label"><label htmlFor="sort-order">Sort by</label><select id="sort-order" className="field" value={sort} onChange={(e) => setSort(e.target.value)}><option value="newest">Newest first</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
          </div>
          {loading ? <p role="status" className="text-sm text-slate-600">Loading products…</p> : loadError ? (
            <div className="rounded-lg bg-red-50 p-4 text-sm text-red-800"><p role="alert">{loadError}</p><button className="mt-2 cursor-pointer font-semibold underline" onClick={() => { setLoadError(''); setLoading(true); setAttempt((n) => n + 1); }}>Try again</button></div>
          ) : visible.length ? (
            <table className="w-full table-fixed border-collapse text-left text-sm">
              <thead className="bg-slate-100 text-xs text-slate-700"><tr><th scope="col" className="w-[40%] px-2 py-3 sm:px-3">Name</th><th scope="col" className="w-[31%] px-2 py-3 sm:px-3">Category</th><th scope="col" className="px-2 py-3 text-right sm:px-3">Price</th></tr></thead>
              <tbody>{visible.map((product) => (
                <tr key={product.id} className="border-b border-slate-100 last:border-0">
                  <td className="px-2 py-3 font-medium [overflow-wrap:anywhere] sm:px-3">{product.name}</td>
                  <td className="px-2 py-3 text-slate-600 [overflow-wrap:anywhere] sm:px-3">{product.category}</td>
                  <td className="px-2 py-3 text-right tabular-nums [overflow-wrap:anywhere] sm:px-3">{money.format(product.price)}</td>
                </tr>
              ))}</tbody>
            </table>
          ) : <div className="rounded-lg bg-slate-50 p-5 text-sm text-slate-700">{search || category ? <>No products match your filters. <button className="cursor-pointer font-semibold text-teal-800 underline" onClick={clearFilters}>Clear filters</button></> : 'No products yet.'}</div>}
        </section>
        <section aria-labelledby="add-title" className="panel">
          <h2 id="add-title" className="text-xl font-semibold">Add a product</h2>
          <p className="mt-1 text-sm text-slate-600">Prices are in Indian rupees.</p>
          <form className="mt-5 space-y-4" onSubmit={addProduct}>
            <label className="label">Product name<input className="field" required maxLength={100} placeholder="e.g. USB-C Cable" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
            <label className="label">Product category<input className="field" required maxLength={50} list="categories" placeholder="e.g. Accessories" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></label>
            <datalist id="categories">{categories.map((item) => <option key={item} value={item} />)}</datalist>
            <label className="label">Price (₹)<input className="field" required type="number" min="0" max="99999999.99" step="0.01" inputMode="decimal" placeholder="0.00" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
            <button disabled={saving || loading || Boolean(loadError)} className="w-full cursor-pointer rounded-lg bg-teal-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-50">{saving ? 'Saving…' : 'Add product'}</button>
            {saveError && <p role="alert" className="text-sm text-red-800">{saveError}</p>}
            {notice && <p role="status" className="text-sm font-medium text-teal-800">{notice}</p>}
          </form>
        </section>
      </main>
    </>
  );
}
