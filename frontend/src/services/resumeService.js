import api from './api'

const resumeService = {
  /**
   * Get all resumes for the authenticated user.
   */
  async getResumes() {
    const response = await api.get('/resumes')
    return response.data?.resumes ?? []
  },

  /**
   * Get a single resume by ID (includes extracted_text).
   * @param {number} id
   */
  async getResume(id) {
    const response = await api.get(`/resumes/${id}`)
    return response.data.resume
  },

  /**
   * Upload a resume file.
   * @param {File} file
   * @param {function} onProgress  Axios upload progress callback (optional)
   */
  async uploadResume(file, onProgress) {
    const formData = new FormData()
    formData.append('resume', file)

    const response = await api.post('/resumes', formData, {
      onUploadProgress: onProgress
        ? (e) => {
            const percent = Math.round((e.loaded * 100) / (e.total || 1))
            onProgress(percent)
          }
        : undefined,
    })

    return response.data
  },

  /**
   * Trigger a secure download for a resume.
   * Downloads the file as a blob and triggers browser save-as dialog.
   * @param {number} id
   * @param {string} filename  The original filename to save as
   */
  async downloadResume(id, filename) {
    try {
      const response = await api.get(`/resumes/${id}/download`, {
        responseType: 'blob',
      })

      // Create a temporary link and click it to trigger download
      const blob = new Blob([response.data], {
        type: response.headers['content-type'] || 'application/octet-stream',
      })
      const url  = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href  = url
      link.setAttribute('download', filename || 'resume.pdf')
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (err) {
      let message = 'Download failed.'
      if (err.response && err.response.data instanceof Blob) {
        try {
          const text = await err.response.data.text()
          const parsed = JSON.parse(text)
          if (parsed.message) message = parsed.message
        } catch (e) {
          message = `Download failed (HTTP ${err.response.status}).`
        }
      } else if (err.response?.data?.message) {
        message = err.response.data.message
      }
      throw new Error(message)
    }
  },

  /**
   * Delete a resume by ID.
   * @param {number} id
   */
  async deleteResume(id) {
    const response = await api.delete(`/resumes/${id}`)
    return response.data
  },

  /**
   * Trigger AI Analysis for a resume.
   * @param {number} id
   */
  async analyzeResume(id) {
    const response = await api.post(`/resumes/${id}/analyze`)
    return response.data
  },

  /**
   * Get existing AI Analysis for a resume.
   * @param {number} id
   */
  async getResumeAnalysis(id) {
    const response = await api.get(`/resumes/${id}/analysis`)
    return response.data
  },

  /**
   * Format file size from bytes to human-readable string.
   * @param {number} bytes
   */
  formatFileSize(bytes) {
    if (bytes === 0) return '0 B'
    const k     = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i     = Math.floor(Math.log(bytes) / Math.log(k))
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
  },
}

export default resumeService
