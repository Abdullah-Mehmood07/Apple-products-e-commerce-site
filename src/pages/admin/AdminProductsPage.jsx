import { useEffect, useState } from 'react'
import { productsAPI } from '../../services/api'

const EMPTY_FORM = {
  id: '', name: '', tagline: '', category: '', price: '',
  badge: 'EPIC', badgeColor: '#A855F7', accentHue: '168,85,247',
  imageSrc: '', stock: 0,
  variants: '',
  specs: '',
  description: '',
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [modal, setModal]       = useState(null) // null | 'add' | product object
  const [form, setForm]         = useState(EMPTY_FORM)
  const [saving, setSaving]     = useState(false)
  const [error, setError]       = useState('')

  const load = () => {
    setLoading(true)
    productsAPI.getAll()
      .then(d => setProducts(d.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openAdd = () => {
    setForm(EMPTY_FORM)
    setError('')
    setModal('add')
  }

  const openEdit = (p) => {
    setForm({
      id: p.id,
      name: p.name,
      tagline: p.tagline || '',
      category: p.category || '',
      price: p.price || '',
      badge: p.badge || 'EPIC',
      badgeColor: p.badgeColor || '#A855F7',
      accentHue: p.accentHue || '168,85,247',
      imageSrc: p.imageSrc || '',
      stock: p.stock ?? 0,
      variants: (p.variants || []).join(', '),
      specs: (p.specs || []).map(s => `${s.key}: ${s.value}`).join('\n'),
      description: (p.description || []).join('\n\n'),
    })
    setError('')
    setModal(p)
  }

  const handleDelete = async (p) => {
    if (!confirm(`Delete "${p.name}"?`)) return
    try {
      await productsAPI.remove(p.id)
      load()
    } catch (e) {
      alert(e.message)
    }
  }

  const handleSave = async () => {
    setError('')
    if (!form.id || !form.name || !form.price) {
      setError('ID, name, and price are required.')
      return
    }
    setSaving(true)
    try {
      const payload = {
        id:          form.id.trim(),
        name:        form.name.trim(),
        tagline:     form.tagline.trim(),
        category:    form.category.trim(),
        price:       form.price.trim(),
        badge:       form.badge,
        badgeColor:  form.badgeColor,
        accentHue:   form.accentHue,
        imageSrc:    form.imageSrc.trim(),
        stock:       Number(form.stock),
        variants:    form.variants.split(',').map(v => v.trim()).filter(Boolean),
        specs:       form.specs.split('\n').filter(Boolean).map(line => {
          const [key, ...rest] = line.split(':')
          return { key: key.trim(), value: rest.join(':').trim() }
        }),
        description: form.description.split('\n\n').map(p => p.trim()).filter(Boolean),
      }
      if (modal === 'add') {
        await productsAPI.create(payload)
      } else {
        await productsAPI.update(modal.id, payload)
      }
      setModal(null)
      load()
    } catch (e) {
      setError(e.message)
    } finally {
      setSaving(false)
    }
  }

  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const inputCls = "w-full bg-transparent border border-white/10 px-3 py-2 text-white/70 text-sm focus:border-white/30 outline-none transition-colors placeholder:text-white/20"
  const labelCls = "text-white/25 text-[9px] tracking-[0.4em] uppercase block mb-1"

  return (
    <div className="px-8 py-10">
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase mb-2">Admin // Catalogue</p>
          <h1 className="text-white font-thin text-3xl tracking-[0.1em] uppercase">Products</h1>
        </div>
        <button onClick={openAdd}
          className="px-6 py-2.5 text-[10px] tracking-[0.3em] uppercase text-black bg-white/90 hover:bg-white transition-colors">
          + Add Product
        </button>
      </div>

      {/* Table */}
      <div className="border-t border-white/[0.06]">
        {loading && <p className="py-10 text-white/20 text-xs tracking-[0.3em] uppercase">Loading...</p>}
        {!loading && products.length === 0 && (
          <p className="py-10 text-white/20 text-xs tracking-[0.3em] uppercase">No products. Add one above.</p>
        )}
        {products.map(p => (
          <div key={p.id} className="flex items-center gap-6 py-4 border-b border-white/[0.04] group">
            <div className="w-10 h-10 shrink-0 flex items-center justify-center"
              style={{ background: `rgba(${p.accentHue},0.08)`, border: `1px solid rgba(${p.accentHue},0.15)` }}>
              <span className="text-[9px] font-thin" style={{ color: `rgba(${p.accentHue},0.6)` }}>
                {p.id.slice(0,2).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white/70 text-sm">{p.name}</p>
              <p className="text-white/25 text-xs mt-0.5">{p.category} · {p.badge}</p>
            </div>
            <span className="text-white/40 text-sm font-mono shrink-0">{p.price}</span>
            <span className="text-white/25 text-xs shrink-0">Stock: {p.stock ?? '—'}</span>
            <div className="flex gap-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => openEdit(p)}
                className="text-white/30 text-[10px] tracking-[0.2em] uppercase hover:text-white/70 transition-colors">
                Edit
              </button>
              <button onClick={() => handleDelete(p)}
                className="text-red-400/40 text-[10px] tracking-[0.2em] uppercase hover:text-red-400/80 transition-colors">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">
          <div className="bg-[#0a0a0a] border border-white/[0.08] w-full max-w-xl max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
              <p className="text-white/60 text-[10px] tracking-[0.4em] uppercase">
                {modal === 'add' ? 'Add Product' : 'Edit Product'}
              </p>
              <button onClick={() => setModal(null)} className="text-white/30 hover:text-white/70 text-sm">✕</button>
            </div>

            <div className="px-6 py-6 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>ID (slug)</label>
                  <input className={inputCls} value={form.id} onChange={f('id')} placeholder="airpods-max" disabled={modal !== 'add'} />
                </div>
                <div>
                  <label className={labelCls}>Price</label>
                  <input className={inputCls} value={form.price} onChange={f('price')} placeholder="$549" />
                </div>
              </div>

              <div>
                <label className={labelCls}>Name</label>
                <input className={inputCls} value={form.name} onChange={f('name')} placeholder="AirPods Max" />
              </div>

              <div>
                <label className={labelCls}>Tagline</label>
                <input className={inputCls} value={form.tagline} onChange={f('tagline')} placeholder="Over-ear headphones, reimagined" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Category</label>
                  <input className={inputCls} value={form.category} onChange={f('category')} placeholder="Audio" />
                </div>
                <div>
                  <label className={labelCls}>Stock</label>
                  <input type="number" className={inputCls} value={form.stock} onChange={f('stock')} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Badge</label>
                  <select className={inputCls} value={form.badge} onChange={f('badge')}
                    style={{ appearance: 'none' }}>
                    <option value="EPIC">EPIC</option>
                    <option value="LEGENDARY">LEGENDARY</option>
                    <option value="RARE">RARE</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Badge Color</label>
                  <input className={inputCls} value={form.badgeColor} onChange={f('badgeColor')} placeholder="#A855F7" />
                </div>
                <div>
                  <label className={labelCls}>Accent RGB</label>
                  <input className={inputCls} value={form.accentHue} onChange={f('accentHue')} placeholder="168,85,247" />
                </div>
              </div>

              <div>
                <label className={labelCls}>Image URL</label>
                <input className={inputCls} value={form.imageSrc} onChange={f('imageSrc')} placeholder="/assets/airpods-max.png" />
              </div>

              <div>
                <label className={labelCls}>Variants (comma separated)</label>
                <input className={inputCls} value={form.variants} onChange={f('variants')} placeholder="Midnight, Starlight, Blue" />
              </div>

              <div>
                <label className={labelCls}>Specs (one per line — KEY: Value)</label>
                <textarea className={inputCls} rows={4} value={form.specs} onChange={f('specs')}
                  placeholder={'DRIVER: 40 mm\nCHIP: Apple H2'} />
              </div>

              <div>
                <label className={labelCls}>Description (paragraphs separated by blank line)</label>
                <textarea className={inputCls} rows={4} value={form.description} onChange={f('description')}
                  placeholder="First paragraph..." />
              </div>

              {error && <p className="text-red-400/70 text-xs">{error}</p>}

              <div className="flex gap-3 pt-2">
                <button onClick={() => setModal(null)}
                  className="px-6 py-2.5 text-[10px] tracking-[0.3em] uppercase text-white/30 border border-white/10 hover:border-white/25 transition-colors">
                  Cancel
                </button>
                <button onClick={handleSave} disabled={saving}
                  className="flex-1 py-2.5 text-[10px] tracking-[0.3em] uppercase text-black transition-all"
                  style={{ background: saving ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.9)' }}>
                  {saving ? 'Saving...' : modal === 'add' ? 'Create Product' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
