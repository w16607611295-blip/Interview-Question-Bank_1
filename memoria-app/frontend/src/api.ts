const API_BASE = (import.meta as any).env.VITE_API_URL || '/api'

export interface Flashcard {
  id: number
  question: string
  framework: string
  answer: string
  mastery: string
  job_id: number
}

export interface Job {
  id: number
  name: string
}

export interface StoreData {
  [key: string]: Flashcard[]
}

async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`)
  }
  return response.json()
}

export const api = {
  async getAllData(): Promise<StoreData> {
    return fetchApi('/all-data')
  },

  async getJobs(): Promise<Job[]> {
    return fetchApi('/jobs')
  },

  async createJob(name: string): Promise<Job> {
    return fetchApi('/jobs', {
      method: 'POST',
      body: JSON.stringify({ name }),
    })
  },

  async updateJob(jobId: number, name: string): Promise<Job> {
    return fetchApi(`/jobs/${jobId}`, {
      method: 'PUT',
      body: JSON.stringify({ name }),
    })
  },

  async deleteJob(jobId: number): Promise<void> {
    return fetchApi(`/jobs/${jobId}`, {
      method: 'DELETE',
    })
  },

  async getFlashcards(jobId: number): Promise<Flashcard[]> {
    return fetchApi(`/jobs/${jobId}/flashcards`)
  },

  async createFlashcard(
    jobId: number,
    data: Omit<Flashcard, 'id' | 'job_id' | 'created_at' | 'updated_at'>
  ): Promise<Flashcard> {
    return fetchApi(`/jobs/${jobId}/flashcards`, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  async updateFlashcard(
    flashcardId: number,
    data: Partial<Omit<Flashcard, 'id' | 'job_id' | 'created_at' | 'updated_at'>>
  ): Promise<Flashcard> {
    return fetchApi(`/flashcards/${flashcardId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  },

  async deleteFlashcard(flashcardId: number): Promise<void> {
    return fetchApi(`/flashcards/${flashcardId}`, {
      method: 'DELETE',
    })
  },
}
