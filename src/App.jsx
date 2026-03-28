import { useState } from 'react'
import { List, Calendar, BookOpen } from 'lucide-react'
import ListView from './pages/ListView'
import CalendarView from './pages/CalendarView'
import './App.css'

function App() {
  const [view, setView] = useState('list')

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-brand">
          <BookOpen size={24} />
          <h1>ReadLog</h1>
        </div>
        <nav className="app-nav">
          <button
            className={`nav-btn ${view === 'list' ? 'active' : ''}`}
            onClick={() => setView('list')}
          >
            <List size={18} />
            List
          </button>
          <button
            className={`nav-btn ${view === 'calendar' ? 'active' : ''}`}
            onClick={() => setView('calendar')}
          >
            <Calendar size={18} />
            Calendar
          </button>
        </nav>
      </header>

      <main className="app-main">
        {view === 'list' && <ListView />}
        {view === 'calendar' && <CalendarView />}
      </main>
    </div>
  )
}

export default App
