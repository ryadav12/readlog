import { useState } from 'react'
import { Trash2, ExternalLink, Edit3, Check, X } from 'lucide-react'
import { updateEntry, deleteEntry } from '../lib/entries'

const TYPE_EMOJI = {
  book: '📖',
  article: '📄',
  podcast: '🎧',
  video: '🎬',
  audiobook: '🔊',
  other: '📌',
}

const STATUS_LABELS = {
  finished: 'Finished',
  in_progress: 'In Progress',
  abandoned: 'Abandoned',
}

export default function EntryCard({ entry, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(entry.title)
  const [editNotes, setEditNotes] = useState(entry.notes || '')
  const [deleting, setDeleting] = useState(false)

  const handleSaveEdit = async () => {
    try {
      const updated = await updateEntry(entry.id, {
        title: editTitle.trim(),
        notes: editNotes || null,
      })
      onUpdate(updated)
      setEditing(false)
    } catch (err) {
      console.error('Failed to update:', err)
    }
  }

  const handleDelete = async () => {
    if (!deleting) {
      setDeleting(true)
      return
    }
    try {
      await deleteEntry(entry.id)
      onDelete(entry.id)
    } catch (err) {
      console.error('Failed to delete:', err)
      setDeleting(false)
    }
  }

  return (
    <div className="entry-card">
      <div className="entry-main">
        <span className="entry-type-emoji">{TYPE_EMOJI[entry.type] || '📌'}</span>

        <div className="entry-content">
          {editing ? (
            <div className="entry-editing">
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                autoFocus
              />
              <textarea
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Notes..."
                rows={2}
              />
              <div className="entry-edit-actions">
                <button className="btn-icon" onClick={handleSaveEdit}><Check size={14} /></button>
                <button className="btn-icon" onClick={() => setEditing(false)}><X size={14} /></button>
              </div>
            </div>
          ) : (
            <>
              <div className="entry-title-row">
                <span className="entry-title">{entry.title}</span>
                {entry.url && (
                  <a href={entry.url} target="_blank" rel="noopener noreferrer" className="entry-link">
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
              <div className="entry-meta">
                <span className="entry-type-badge">{entry.type}</span>
                <span className={`entry-status entry-status-${entry.status}`}>
                  {STATUS_LABELS[entry.status]}
                </span>
                <span className="entry-date">{new Date(entry.date).toLocaleDateString()}</span>
              </div>
              {entry.tags?.length > 0 && (
                <div className="entry-tags">
                  {entry.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
              )}
              {entry.notes && <p className="entry-notes">{entry.notes}</p>}
            </>
          )}
        </div>

        <div className="entry-actions">
          <button className="btn-icon" onClick={() => setEditing(!editing)} title="Edit">
            <Edit3 size={14} />
          </button>
          <button
            className={`btn-icon ${deleting ? 'btn-danger' : ''}`}
            onClick={handleDelete}
            title={deleting ? 'Click again to confirm' : 'Delete'}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
