import api from './api'

const builderResumeService = {
  /**
   * List all built resumes for the user.
   */
  async getResumes() {
    const response = await api.get('/builder-resumes')
    return response.data?.resumes ?? []
  },

  /**
   * Create a new builder resume with template & title.
   */
  async createResume(data = {}) {
    const response = await api.post('/builder-resumes', data)
    return response.data?.resume
  },

  /**
   * Get single builder resume with full section data.
   */
  async getResume(id) {
    const response = await api.get(`/builder-resumes/${id}`)
    return response.data?.resume
  },

  /**
   * Update / Save a builder resume.
   */
  async updateResume(id, data) {
    const response = await api.put(`/builder-resumes/${id}`, data)
    return response.data?.resume
  },

  /**
   * Duplicate a builder resume.
   */
  async duplicateResume(id) {
    const response = await api.post(`/builder-resumes/${id}/duplicate`)
    return response.data?.resume
  },

  /**
   * Delete a builder resume.
   */
  async deleteResume(id) {
    const response = await api.delete(`/builder-resumes/${id}`)
    return response.data
  },
}

export default builderResumeService
