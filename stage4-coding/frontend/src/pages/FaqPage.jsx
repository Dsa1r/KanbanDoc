import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FAQ_CATEGORIES } from '../data/faqs.js'
import './FaqPage.css'

const FILTERS = [{ id: 'all', title: 'All' }, ...FAQ_CATEGORIES.map(({ id, title }) => ({ id, title }))]

// Number every question once (01–12) so numbers stay stable while filtering.
const NUMBERED = (() => {
  let n = 0
  return FAQ_CATEGORIES.map((cat) => ({
    ...cat,
    items: cat.items.map((item) => ({ ...item, id: `faq-${++n}`, number: String(n).padStart(2, '0') })),
  }))
})()

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

function ToggleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="faq__toggle-icon">
      <path d="M5 12h14" />
      <path d="M12 5v14" className="faq__toggle-vertical" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export default function FaqPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [openId, setOpenId] = useState('faq-1')
  const searchRef = useRef(null)

  const isMac = typeof navigator !== 'undefined' && /mac/i.test(navigator.platform || '')

  // Cmd/Ctrl + K focuses the search box
  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const sections = useMemo(() => {
    const term = query.trim().toLowerCase()
    return NUMBERED.map((cat, index) => ({
      ...cat,
      number: String(index + 1).padStart(2, '0'),
      items: cat.items.filter(
        (item) =>
          (category === 'all' || category === cat.id) &&
          (!term || item.q.toLowerCase().includes(term) || item.a.toLowerCase().includes(term)),
      ),
    })).filter((cat) => cat.items.length > 0)
  }, [query, category])

  return (
    <main className="faq">
      <section className="faq__hero">
        <nav className="faq__crumbs" aria-label="Breadcrumb">
          <span>Support &amp; help</span>
          <span className="faq__crumb-sep" aria-hidden="true" />
          <strong aria-current="page">Frequently asked questions</strong>
        </nav>

        <span className="faq__badge">HERE TO HELP YOU MOVE FORWARD</span>
        <h1 className="faq__title">
          Less wondering.
          <span>More building.</span>
        </h1>
        <p className="faq__lead">
          Find quick answers about setting up projects, AI task planning, and managing your Kanban board.
        </p>

        <div className="faq__search">
          <SearchIcon />
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a question or keyword..."
            aria-label="Search frequently asked questions"
          />
          <kbd aria-hidden="true">{isMac ? '⌘ K' : 'Ctrl K'}</kbd>
        </div>

        <div className="faq__filters" role="group" aria-label="Filter by topic">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`faq__chip ${category === f.id ? 'is-active' : ''}`}
              aria-pressed={category === f.id}
              onClick={() => setCategory(f.id)}
            >
              {f.title}
            </button>
          ))}
        </div>
      </section>

      <div className="faq__list">
        {sections.length === 0 && (
          <div className="faq__empty" role="status">
            <p>No questions match “{query.trim()}”.</p>
            <button type="button" onClick={() => { setQuery(''); setCategory('all') }}>
              Clear search
            </button>
          </div>
        )}

        {sections.map((cat) => (
          <section key={cat.id} className="faq__group" aria-labelledby={`${cat.id}-title`}>
            <header className="faq__group-head">
              <span className="faq__group-num">{cat.number}</span>
              <h2 id={`${cat.id}-title`}>{cat.title}</h2>
              <span className="faq__group-count">
                {cat.items.length} {cat.items.length === 1 ? 'question' : 'questions'}
              </span>
            </header>

            {cat.items.map((item) => {
              const open = openId === item.id
              return (
                <article key={item.id} className={`faq__item ${open ? 'is-open' : ''}`}>
                  <h3>
                    <button
                      type="button"
                      className="faq__q"
                      aria-expanded={open}
                      aria-controls={`${item.id}-panel`}
                      id={`${item.id}-button`}
                      onClick={() => setOpenId(open ? null : item.id)}
                    >
                      <span className="faq__q-num">{item.number}</span>
                      <span className="faq__q-text">{item.q}</span>
                      <span className="faq__toggle"><ToggleIcon /></span>
                    </button>
                  </h3>
                  <div
                    className="faq__panel"
                    id={`${item.id}-panel`}
                    role="region"
                    aria-labelledby={`${item.id}-button`}
                  >
                    <div className="faq__panel-inner">
                      <p>{item.a}</p>
                      {item.link && (
                        <Link to={item.link.to} className="faq__link">
                          {item.link.label} <ArrowIcon />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </section>
        ))}
      </div>
    </main>
  )
}
