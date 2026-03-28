import { useState, useEffect, useRef } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import { getEntriesByDateRange } from '../lib/entries'
import AddEntryForm from '../components/AddEntryForm'

const TYPE_COLORS = {
  book: '#4f46e5',
  article: '#0891b2',
  podcast: '#7c3aed',
  video: '#dc2626',
  audiobook: '#ea580c',
  other: '#6b7280',
}

const TYPE_EMOJI = {
  book: '📖',
  article: '📄',
  podcast: '🎧',
  video: '🎬',
  audiobook: '🔊',
  other: '📌',
}

export default function CalendarView() {
  const [entries, setEntries] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)
  const calendarRef = useRef(null)

  const fetchRange = async (start, end) => {
    try {
      const data = await getEntriesByDateRange(
        start.toISOString().split('T')[0],
        end.toISOString().split('T')[0]
      )
      setEntries(data)
    } catch (err) {
      console.error('Failed to fetch entries:', err)
    }
  }

  const calendarEvents = entries.map(entry => ({
    id: entry.id,
    title: `${TYPE_EMOJI[entry.type] || '📌'} ${entry.title}`,
    date: entry.date,
    backgroundColor: TYPE_COLORS[entry.type] || TYPE_COLORS.other,
    borderColor: TYPE_COLORS[entry.type] || TYPE_COLORS.other,
    extendedProps: entry,
  }))

  const handleDateClick = (info) => {
    setSelectedDate(info.dateStr)
    setShowForm(true)
  }

  const handleDatesSet = (info) => {
    fetchRange(info.start, info.end)
  }

  const handleAdd = (newEntry) => {
    setEntries([...entries, newEntry])
    setShowForm(false)
  }

  return (
    <div className="calendar-view">
      {showForm && (
        <div className="calendar-form-overlay">
          <AddEntryForm
            onAdd={handleAdd}
            onClose={() => setShowForm(false)}
          />
        </div>
      )}

      <div className="calendar-legend">
        {Object.entries(TYPE_EMOJI).map(([type, emoji]) => (
          <span key={type} className="legend-item">
            {emoji} {type.charAt(0).toUpperCase() + type.slice(1)}
          </span>
        ))}
      </div>

      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        events={calendarEvents}
        dateClick={handleDateClick}
        datesSet={handleDatesSet}
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,dayGridWeek',
        }}
        height="auto"
        eventDisplay="block"
        dayMaxEvents={3}
      />
    </div>
  )
}
