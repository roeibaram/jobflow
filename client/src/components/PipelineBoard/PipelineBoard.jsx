import { formatDisplayDate } from '../../utils/date'
import { groupApplicationsByStatus } from '../../utils/pipeline'
import './PipelineBoard.css'

export function PipelineBoard({
  applications,
  editingApplicationId,
  onDelete,
  onEdit,
  onStatusChange,
  updatingApplicationId
}) {
  const columns = groupApplicationsByStatus(applications)

  return (
    <section className="pipeline-board" aria-label="Applications by status">
      {columns.map(({ status, applications: columnApplications }) => (
        <section className="pipeline-board__column" key={status} aria-labelledby={`pipeline-${status}`}>
          <div className="pipeline-board__column-heading">
            <h2 id={`pipeline-${status}`}>{status}</h2>
            <span className="pipeline-board__count" aria-label={`${columnApplications.length} applications`}>
              {columnApplications.length}
            </span>
          </div>

          {columnApplications.length ? (
            <ul className="pipeline-board__list">
              {columnApplications.map((application) => {
                const isEditing = editingApplicationId === application.id

                return (
                  <li className="pipeline-board__item" key={application.id}>
                    <article className="pipeline-card">
                      <p className="pipeline-card__role">{application.roleTitle}</p>
                      <h3 className="pipeline-card__company">{application.companyName}</h3>
                      <p className="pipeline-card__date">
                        Applied {formatDisplayDate(application.dateApplied)}
                      </p>

                      {application.followUpDate ? (
                        <p className="pipeline-card__follow-up">
                          Follow up {formatDisplayDate(application.followUpDate)}
                        </p>
                      ) : null}

                      <label className="pipeline-card__status">
                        <span className="pipeline-card__label">Move to</span>
                        <select
                          aria-label={`Move ${application.companyName} to another status`}
                          disabled={Boolean(updatingApplicationId) || isEditing}
                          onChange={(event) => onStatusChange(application, event.target.value)}
                          value={application.status}
                        >
                          {columns.map((column) => (
                            <option key={column.status} value={column.status}>
                              {column.status}
                            </option>
                          ))}
                        </select>
                      </label>

                      {isEditing ? (
                        <p className="pipeline-card__editing-note">Finish editing this application to move it.</p>
                      ) : null}

                      <div className="pipeline-card__actions">
                        <button type="button" onClick={() => onEdit(application)}>Edit</button>
                        <button type="button" onClick={() => onDelete(application.id)}>Delete</button>
                      </div>
                    </article>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="pipeline-board__empty">No applications here yet.</p>
          )}
        </section>
      ))}
    </section>
  )
}
