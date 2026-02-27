const JSON_HEADERS = { 'Content-Type': 'application/json' }

async function apiFetch(path, { method = 'GET', body } = {}) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: JSON_HEADERS,
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`API ${method} ${path} failed: ${res.status} ${text}`)
  }
  return res.json()
}

export async function sendChat({ sessionId, userId, message }) {
  return apiFetch('/chat', { method: 'POST', body: { sessionId, userId, message } })
}

export async function getChat({ sessionId }) {
  return apiFetch(`/chat/${encodeURIComponent(sessionId)}`)
}

export async function getRoadmapProgress({ userId }) {
  return apiFetch(`/roadmap/progress?userId=${encodeURIComponent(userId)}`)
}

export async function setRoadmapProgress({ userId, roadmapId, stepId, done }) {
  return apiFetch('/roadmap/progress', { method: 'POST', body: { userId, roadmapId, stepId, done } })
}

