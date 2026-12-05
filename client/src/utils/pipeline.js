import { applicationPipelineStatuses } from '../constants/options.js'

export function groupApplicationsByStatus(applications) {
  return applicationPipelineStatuses.map((status) => ({
    status,
    applications: applications.filter((application) => application.status === status)
  }))
}
