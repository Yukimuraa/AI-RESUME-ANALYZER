/**
 * Helper to download an HTML element as a PDF file in the browser.
 * Uses html2pdf.js dynamically loaded via CDN, with fallback to window.print().
 */
export async function downloadResumeAsPDF(elementId = 'resume-print-area', filename = 'Resume.pdf') {
  const element = document.getElementById(elementId)
  if (!element) {
    window.print()
    return
  }

  // Ensure html2pdf is available on window
  if (!window.html2pdf) {
    await new Promise((resolve, reject) => {
      const existingScript = document.getElementById('html2pdf-script')
      if (existingScript) {
        resolve()
        return
      }
      const script = document.createElement('script')
      script.id = 'html2pdf-script'
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js'
      script.onload = () => resolve()
      script.onerror = () => reject(new Error('Failed to load html2pdf'))
      document.head.appendChild(script)
    })
  }

  const safeName = filename.replace(/[^a-zA-Z0-9_\-\.]/g, '_')
  const opt = {
    margin: [10, 10, 10, 10], // top, left, bottom, right in mm
    filename: safeName.endsWith('.pdf') ? safeName : `${safeName}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
      scrollX: 0,
      scrollY: 0,
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
  }

  try {
    // Find the sheet inside element
    const sheet = element.querySelector('.resume-sheet') || element
    await window.html2pdf().set(opt).from(sheet).save()
  } catch (err) {
    console.warn('html2pdf export failed, falling back to window.print():', err)
    window.print()
  }
}
