import { useState, useEffect } from 'react'
import { Plus, Search, Filter } from 'lucide-react'
import { getEntries } from '../lib/entries'
import EntryCard from '../components/EntryCard'
import AddEntryForm from '../components/AddEntryForm'

const TYPES = ['all', 'book', 'article', 'podcast', 'video', 'audiobook', 'other']

export default function ListView() {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const fetchEntries = async () => {
    setLoading(true)
    try {
      const data = await getEntries({
        type: filterType !== 'all' ? filterType : undefined,
        status: filterStatus !== 'all' ? filterStatus : undefined,
        search: search || undefined,
      })
      setEntries(data)
    } catch (err) {
      console.error('Failed to fetch entries:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEntries()
  }, [filterType, filterStatus])

  const handleSearch = (e) => {
    e.preventDefault()
    fetchEntries()
  }

  const handleAdd = (newEntry) => {
    setEntries([newEntry, ...entries])
    setShowForm(false)
  }

  const handleUpdate = (updated) => {
    setEntries(entries.map(e => e.id === updated.id ? updated : e))
  }

  const handleDelete = (id) => {
    setEntries(entries.filter(e => e.id !== id))
  }

  return (
    <div className="list-view">
      <div className="list-toolbar">
        <form className="search-bar" onSubmit={handleSearch}>
          <Search size={16} />
          <input
            type="text"
            placeholder="Search entries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </form>

        <div className="filters">
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            {TYPES.map(t => (
              <option key={t} value={t}>{t === 'all' ? 'All Types' : t.charAt(0).toUpperCase() + t.slice(1)}</option>
            ))}
          </select>

          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">All Status</option>
            <option value="finished">Finished</option>
            <option value="in_progress">In Progress</option>
            <option value="abandoned">Abandoned</option>
          </select>
        </div>

        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={16} />
          Add
        </button>
      </div>

      {showForm && (
        <AddEntryForm onAdd={handleAdd} onClose={() => setShowForm(false)} />
      )}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : entries.length === 0 ? (
        <div className="empty-state">
          <p>No entries yet. Start tracking what you read and listen to!</p>
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            <Plus size={16} />
            Add your first entry
          </button>
        </div>
      ) : (
        <div className="entries-list">
          {entries.map(entry => (
            <EntryCard
              key={entry.id}
              entry={entry}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <div className="list-footer">
        <span>{entries.length} {entries.length === 1 ? 'entry' : 'entries'}</span>
      </div>
    </div>
  )
}
