import { useEffect, useState } from 'react'
import './App.css'

const studentsEndpoint = '/api/students'

const emptyForm = {
  fullName: '',
  email: '',
  phone: '',
  course: '',
}

async function apiRequest(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  let payload
  try {
    payload = await response.json()
  } catch {
    throw new Error('The server returned an invalid response.')
  }

  if (!response.ok) {
    const validationErrors = Array.isArray(payload.errors)
      ? ` ${payload.errors.join(' ')}`
      : ''
    throw new Error(`${payload.message || 'The request failed.'}${validationErrors}`)
  }

  return payload
}

function formatDate(value) {
  if (!value) return '—'

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function App() {
  const [students, setStudents] = useState([])
  const [totalStudents, setTotalStudents] = useState(0)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [pageError, setPageError] = useState('')
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setLoading(true)
      setPageError('')

      try {
        const query = search.trim()
        const searchParams = new URLSearchParams()
        if (query) searchParams.set('q', query)

        const studentsPath = query
          ? `${studentsEndpoint}?${searchParams.toString()}`
          : studentsEndpoint
        const [studentData, countData] = await Promise.all([
          apiRequest(studentsPath, { signal: controller.signal }),
          apiRequest(`${studentsEndpoint}/count`, { signal: controller.signal }),
        ])

        if (!Array.isArray(studentData.students)) {
          throw new Error('The server returned an invalid student list.')
        }
        if (!Number.isFinite(countData.totalStudents)) {
          throw new Error('The server returned an invalid student count.')
        }

        setStudents(studentData.students)
        setTotalStudents(countData.totalStudents)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setPageError(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }, 250)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [search, refreshKey])

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
    setFormError('')
  }

  function startEditing(student) {
    setEditingId(student._id)
    setForm({
      fullName: student.fullName || '',
      email: student.email || '',
      phone: student.phone || '',
      course: student.course || '',
    })
    setFormError('')
    setNotice('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setFormError('')
    setNotice('')

    try {
      await apiRequest(
        editingId ? `${studentsEndpoint}/${editingId}` : studentsEndpoint,
        {
          method: editingId ? 'PUT' : 'POST',
          body: JSON.stringify(form),
        },
      )

      setNotice(editingId ? 'Student details updated.' : 'Student added successfully.')
      resetForm()
      setRefreshKey((key) => key + 1)
    } catch (error) {
      setFormError(error.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(student) {
    const confirmed = window.confirm(`Delete ${student.fullName} from the student list?`)
    if (!confirmed) return

    setPageError('')
    setNotice('')

    try {
      await apiRequest(`${studentsEndpoint}/${student._id}`, { method: 'DELETE' })
      setNotice(`${student.fullName} was deleted.`)
      if (editingId === student._id) resetForm()
      setRefreshKey((key) => key + 1)
    } catch (error) {
      setPageError(error.message)
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#dashboard" aria-label="Campus home">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>campus<span className="brand-period">.</span></span>
        </a>

        <div className="sidebar-label">WORKSPACE</div>
        <div className="sidebar-link sidebar-link-active" aria-current="page">
          <span className="sidebar-icon" aria-hidden="true">▦</span>
          Overview
        </div>
        <div className="sidebar-link">
          <span className="sidebar-icon" aria-hidden="true">♙</span>
          Students
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar" aria-hidden="true">A</div>
          <div>
            <strong>Administrator</strong>
            <span>School workspace</span>
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> Overview</div>
          <div className="topbar-status"><span /> Academic records</div>
        </header>

        <section className="page-heading">
          <div>
            <p className="eyebrow">STUDENT MANAGEMENT</p>
            <h1>Good day, Admin <span aria-hidden="true">✦</span></h1>
            <p className="page-subtitle">Manage your student records all in one place.</p>
          </div>
          <div className="today-label">
            <span className="today-dot" />
            Dashboard
          </div>
        </section>

        {pageError && (
          <div className="alert alert-error" role="alert">
            <span>{pageError}</span>
            <button
              className="text-button"
              type="button"
              onClick={() => setRefreshKey((key) => key + 1)}
            >
              Try again
            </button>
          </div>
        )}
        {notice && <div className="alert alert-success" role="status">{notice}</div>}

        <section className="summary-grid" aria-label="Student summary">
          <article className="summary-card total-card">
            <div className="summary-card-top">
              <span className="summary-icon total-icon" aria-hidden="true">♙</span>
              <span className="summary-caption">ALL TIME</span>
            </div>
            <p className="summary-label">Total students</p>
            <div className="summary-value">
              {loading && !pageError ? <span className="value-skeleton" /> : totalStudents}
            </div>
            <p className="summary-footnote">Across all courses</p>
          </article>

          <article className="welcome-card">
            <div className="welcome-copy">
              <span className="welcome-kicker">YOUR CAMPUS, AT A GLANCE</span>
              <h2>Every student.<br />One clear view.</h2>
              <p>Keep student information organized and up to date.</p>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <span className="art-orbit art-orbit-one" />
              <span className="art-orbit art-orbit-two" />
              <span className="art-spark">✳</span>
              <span className="art-card art-card-one">Aa</span>
              <span className="art-card art-card-two">✦</span>
            </div>
          </article>
        </section>

        <section className="workspace-grid">
          <article className="panel students-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">DIRECTORY</p>
                <h2>Student records</h2>
              </div>
              <span className="record-count">{students.length} shown</span>
            </div>

            <label className="search-box">
              <span className="search-icon" aria-hidden="true">⌕</span>
              <span className="visually-hidden">Search students</span>
              <input
                type="search"
                placeholder="Search by name, email, or course..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              {search && (
                <button
                  className="clear-search"
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch('')}
                >
                  ×
                </button>
              )}
            </label>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">STUDENT</th>
                    <th scope="col">COURSE</th>
                    <th scope="col">PHONE</th>
                    <th scope="col">ENROLLED</th>
                    <th scope="col"><span className="visually-hidden">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td className="table-message" colSpan="5">Loading student records...</td>
                    </tr>
                  ) : students.length === 0 ? (
                    <tr>
                      <td className="table-message" colSpan="5">
                        {search ? 'No students match your search.' : 'No students yet. Add the first student using the form.'}
                      </td>
                    </tr>
                  ) : (
                    students.map((student) => (
                      <tr key={student._id}>
                        <td>
                          <div className="student-cell">
                            <span className="student-avatar" aria-hidden="true">
                              {getInitials(student.fullName)}
                            </span>
                            <span className="student-identity">
                              <strong>{student.fullName}</strong>
                              <span>{student.email}</span>
                            </span>
                          </div>
                        </td>
                        <td><span className="course-pill">{student.course}</span></td>
                        <td className="muted-cell">{student.phone || '—'}</td>
                        <td className="muted-cell">{formatDate(student.enrollmentDate || student.createdAt)}</td>
                        <td>
                          <div className="row-actions">
                            <button
                              className="icon-button"
                              type="button"
                              aria-label={`Edit ${student.fullName}`}
                              title="Edit student"
                              onClick={() => startEditing(student)}
                            >
                              <svg viewBox="0 0 20 20" aria-hidden="true">
                                <path d="m13.8 3.2 3 3M3.5 16.5l3.4-.7L16 6.7a1.4 1.4 0 0 0-2-2l-9.1 9.1-.7 2.7Z" />
                              </svg>
                            </button>
                            <button
                              className="icon-button delete-button"
                              type="button"
                              aria-label={`Delete ${student.fullName}`}
                              title="Delete student"
                              onClick={() => handleDelete(student)}
                            >
                              <svg viewBox="0 0 20 20" aria-hidden="true">
                                <path d="M4.5 6h11m-9.8 0 .6 10h7.4l.6-10M8 6V4h4v2m-3 3v4m2-4v4" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              <span>
                Showing <strong>{students.length}</strong> of <strong>{totalStudents}</strong> students
              </span>
              <span className="live-indicator"><span /> Live records</span>
            </div>
          </article>

          <aside className="panel form-panel">
            <div className="panel-heading form-heading">
              <div>
                <p className="eyebrow">{editingId ? 'UPDATE RECORD' : 'NEW RECORD'}</p>
                <h2>{editingId ? 'Edit student' : 'Add a student'}</h2>
              </div>
              <span className="form-heading-icon" aria-hidden="true">{editingId ? '✎' : '+'}</span>
            </div>

            <p className="form-intro">
              {editingId
                ? 'Make changes to this student’s information.'
                : 'Enter the student’s details to add them to your directory.'}
            </p>

            <form className="student-form" onSubmit={handleSubmit}>
              <label className="field">
                <span>Full name <b>*</b></span>
                <input
                  autoComplete="name"
                  maxLength="100"
                  name="fullName"
                  onChange={(event) => setForm({ ...form, fullName: event.target.value })}
                  placeholder="e.g. Maya Patel"
                  required
                  value={form.fullName}
                />
              </label>

              <label className="field">
                <span>Email address <b>*</b></span>
                <input
                  autoComplete="email"
                  maxLength="254"
                  name="email"
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  placeholder="student@example.com"
                  required
                  type="email"
                  value={form.email}
                />
              </label>

              <div className="field-row">
                <label className="field">
                  <span>Phone</span>
                  <input
                    autoComplete="tel"
                    maxLength="30"
                    name="phone"
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                    placeholder="Phone number"
                    value={form.phone}
                  />
                </label>

                <label className="field">
                  <span>Course <b>*</b></span>
                  <input
                    maxLength="100"
                    name="course"
                    onChange={(event) => setForm({ ...form, course: event.target.value })}
                    placeholder="e.g. Computer Science"
                    required
                    value={form.course}
                  />
                </label>
              </div>

              {formError && <div className="form-error" role="alert">{formError}</div>}

              <button className="submit-button" type="submit" disabled={saving}>
                {saving ? 'Saving...' : editingId ? 'Save changes' : 'Add student'}
                {!saving && <span aria-hidden="true">→</span>}
              </button>

              {editingId && (
                <button className="cancel-button" type="button" onClick={resetForm}>
                  Cancel editing
                </button>
              )}
            </form>

            <div className="form-note">
              <span aria-hidden="true">✦</span>
              Fields marked with * are required.
            </div>
          </aside>
        </section>

        <footer className="page-footer">
          <span>Campus student management</span>
          <span>Keeping records simple.</span>
        </footer>
      </main>
    </div>
  )
}

export default App
