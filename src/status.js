export function getDeploymentMessage(version) {
  return `Deployment ${version} is live`
}

export function getServiceState(healthy) {
  return healthy ? 'Operational' : 'Needs attention'
}
