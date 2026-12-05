import test from 'node:test'
import assert from 'node:assert/strict'
import { groupApplicationsByStatus } from './pipeline.js'

test('groups applications into every pipeline stage in board order', () => {
  const applications = [
    { id: '1', status: 'Interviewing' },
    { id: '2', status: 'Saved' },
    { id: '3', status: 'Interviewing' },
    { id: '4', status: 'Rejected' }
  ]

  assert.deepEqual(groupApplicationsByStatus(applications), [
    { status: 'Saved', applications: [{ id: '2', status: 'Saved' }] },
    { status: 'Applied', applications: [] },
    {
      status: 'Interviewing',
      applications: [
        { id: '1', status: 'Interviewing' },
        { id: '3', status: 'Interviewing' }
      ]
    },
    { status: 'Offer', applications: [] },
    { status: 'Rejected', applications: [{ id: '4', status: 'Rejected' }] }
  ])
})
