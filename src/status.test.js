import { describe, expect, it } from 'vitest'
import { getDeploymentMessage, getServiceState } from './status.js'

describe('dashboard status', () => {
  it('shows the deployed version', () => {
    expect(getDeploymentMessage('v1')).toBe('Deployment v1 is live')
  })

  it('shows an operational state for a healthy service', () => {
    expect(getServiceState(true)).toBe('Operational')
  })

  it('shows an alert state for an unhealthy service', () => {
    expect(getServiceState(false)).toBe('Needs attention')
  })
})
