import { useEffect, useMemo, useState } from 'react'
import { createApplication, deleteApplication, getApplications, updateApplication } from './api/applicationsApi'
import { ApplicationForm } from './components/ApplicationForm/ApplicationForm'
import { ApplicationList } from './components/ApplicationList/ApplicationList'
import { DashboardHeader } from './components/DashboardHeader/DashboardHeader'
import { FilterBar } from './components/FilterBar/FilterBar'
import { PipelineBoard } from './components/PipelineBoard/PipelineBoard'
import { ReminderPanel } from './components/ReminderPanel/ReminderPanel'
import { StatsBar } from './components/StatsBar/StatsBar'
import { buildSubmissionPayload, getApplicationStats, getFilteredApplications, getReminderItems } from './utils/application'
import { downloadApplicationsCsv } from './utils/exportApplications'
import './App.css'

function App() {
  const [applications, setApplications] = useState([])
  const [statusFilter, setStatusFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortMode, setSortMode] = useState('recent')
  const [viewMode, setViewMode] = useState('list')
  const [editingApplication, setEditingApplication] = useState(null)
  const [updatingApplicationId, setUpdatingApplicationId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [exportMessage, setExportMessage] = useState('')

  useEffect(() => {
    loadApplications()
  }, [])

  async function loadApplications(showLoader = true) {
    if (showLoader) {
      setLoading(true)
    }

    try {
      const data = await getApplications()
      setApplications(data)
      setErrorMessage('')
    } catch (error) {
      setErrorMessage(error.message || 'Unable to load your applications right now.')
    } finally {
      if (showLoader) {
        setLoading(false)
      }
    }
  }

  async function handleSaveApplication(formData) {
    setIsSubmitting(true)
    setErrorMessage('')

    try {
      if (editingApplication) {
        await updateApplication(editingApplication.id, formData)
      } else {
        await createApplication(formData)
      }

      await loadApplications(false)
      setEditingApplication(null)
    } catch (error) {
      setErrorMessage(error.message || 'Unable to save your changes right now.')
      throw error
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleDeleteApplication(applicationId) {
    const confirmed = window.confirm('Delete this application from the tracker?')

    if (!confirmed) {
      return
    }

    try {
      await deleteApplication(applicationId)
      await loadApplications(false)

      if (editingApplication?.id === applicationId) {
        setEditingApplication(null)
      }
    } catch (error) {
      setErrorMessage(error.message || 'Unable to delete this application right now.')
    }
  }

  async function handleStatusChange(application, status) {
    if (updatingApplicationId || editingApplication?.id === application.id) {
      return
    }

    setUpdatingApplicationId(application.id)
    setErrorMessage('')

    try {
      await updateApplication(
        application.id,
        buildSubmissionPayload({ ...application, status })
      )

      const updatedAt = new Date().toISOString()
      setApplications((currentApplications) => currentApplications.map((currentApplication) => (
        currentApplication.id === application.id
          ? { ...currentApplication, status, updatedAt }
          : currentApplication
      )))
    } catch (error) {
      setErrorMessage(error.message || 'Unable to update this application status right now.')
    } finally {
      setUpdatingApplicationId(null)
    }
  }

  function handleEditApplication(application) {
    setEditingApplication(application)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleCancelEdit() {
    setEditingApplication(null)
  }

  function handleClearFilters() {
    setSearchQuery('')
    setStatusFilter('All')
    setSortMode('recent')
  }

  function handleExportApplications() {
    try {
      downloadApplicationsCsv(applications)
      setErrorMessage('')
      setExportMessage(`Exported ${applications.length} application${applications.length === 1 ? '' : 's'} to CSV.`)
    } catch {
      setExportMessage('')
      setErrorMessage('Unable to export your applications right now.')
    }
  }

  const visibleApplications = useMemo(() => {
    return getFilteredApplications(applications, statusFilter, searchQuery, sortMode)
  }, [applications, searchQuery, sortMode, statusFilter])

  const stats = useMemo(() => getApplicationStats(applications), [applications])
  const reminders = useMemo(() => getReminderItems(applications), [applications])
  const hasActiveView = statusFilter !== 'All'
    || Boolean(searchQuery.trim())
    || sortMode !== 'recent'

  return (
    <div className="app">
      <div className="app__glow app__glow--left" />
      <div className="app__glow app__glow--right" />

      <div className="app__container">
        <DashboardHeader
          exportMessage={exportMessage}
          isExportDisabled={loading || applications.length === 0}
          onExport={handleExportApplications}
        />
        <StatsBar stats={stats} />

        <div className="app__dashboard">
          <main className="app__main">
            <FilterBar
              searchQuery={searchQuery}
              sortMode={sortMode}
              statusFilter={statusFilter}
              hasActiveView={hasActiveView}
              viewMode={viewMode}
              onClearFilters={handleClearFilters}
              onSearchChange={setSearchQuery}
              onSortChange={setSortMode}
              onStatusChange={setStatusFilter}
              onViewModeChange={setViewMode}
              resultCount={visibleApplications.length}
            />

            {errorMessage ? <div className="app__feedback app__feedback--error" role="alert">{errorMessage}</div> : null}

            {loading ? (
              <div className="app__loading">Loading Jobflow...</div>
            ) : (
              viewMode === 'board' ? (
                <PipelineBoard
                  applications={visibleApplications}
                  editingApplicationId={editingApplication?.id}
                  onDelete={handleDeleteApplication}
                  onEdit={handleEditApplication}
                  onStatusChange={handleStatusChange}
                  updatingApplicationId={updatingApplicationId}
                />
              ) : (
                <ApplicationList
                  applications={visibleApplications}
                  hasActiveView={hasActiveView}
                  onClearFilters={handleClearFilters}
                  onEdit={handleEditApplication}
                  onDelete={handleDeleteApplication}
                />
              )
            )}
          </main>

          <aside className="app__sidebar">
            <ApplicationForm
              key={editingApplication?.id ?? 'new-application'}
              applicationToEdit={editingApplication}
              isSubmitting={isSubmitting}
              onSubmit={handleSaveApplication}
              onCancelEdit={handleCancelEdit}
            />
            <ReminderPanel reminders={reminders} />
          </aside>
        </div>
      </div>
    </div>
  )
}

export default App
