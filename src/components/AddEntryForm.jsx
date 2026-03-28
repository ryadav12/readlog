import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { addEntry } from '../lib/entries'

const TYPES = [
  { value: 'book', label: 'Book' },
  { value: 'article', label: 'Article' },
  { value: 'podcast', label: 'Podcast' },
  { value: 'video', label: 'Video' },
  { value: 'audiobook', label: 'Audiobook' },
  { value: 'other', label: 'Other' },
]

const STATUSES = [
  { value: 'finished', label: 'Finished' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'abandoned', label: 'Abandoned' },
]

export default function AddEntryForm({ onAdd, onClose }) {
  const [form, setForm] = useState({
    title: '',
    type: 'book',
    status: 'finished',
    date: new Date().toISOString().split('T')[0],
    notes: '',
    tags: '',
    url: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) return

    setLoading(true)
    setError(null)

    try {
      const entry = {
        ...form,
        title: form.title.trim(),
        tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
        notes: form.notes || null,
        url: form.url || null,
      }
      const saved = await addEntry(entry)
      onAdd(saved)
      setForm({
        title: '',
        type: 'book',
        status: 'finished',
        date: new Date().toISOString().split('T')[0],
        notes: '',
        tags: '',
        url: '',
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  return (
    <div className="add-entry-form">
      <div className="form-header">
        <h3>Add Entry</h3>
        {onClose && (
          <button className="btn-icon" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            type="text"
            placeholder="What did you read or listen to?"
            value={form.title}
            onChange={update('title')}
            autoFocus
            required
          />
        </div>

        <div className="form-row form-row-inline">
          <select value={form.type} onChange={update('type')}>
            {TYPES.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>

          <select value={form.status} onChange={update('status')}>
            {STATUSES.map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>

          <input
            type="date"
            value={form.date}
            onChange={update('date')}
          />
        </div>

        <div className="form-row">
          <input
            type="text"
            placeholder="Tags (comma separated)"
            value={form.tags}
            onChange={update('tags')}
          />
        </div>

        <div className="form-row">
          <input
            type="url"
            placeholder="URL (optional)"
            value={form.url}
            onChange={update('url')}
          />
        </div>

        <div className="form-row">
          <textarea
            placeholder="Notes (optional)"
            value={form.notes}
            onChange={update('notes')}
            rows={3}
          />
        </div>

        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="btn-primary" disabled={loading}>
          <Plus size={16} />
          {loading ? 'Adding...' : 'Add Entry'}
        </button>
      </form>
    </div>
  )
}
