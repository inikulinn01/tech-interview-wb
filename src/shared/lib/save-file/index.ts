export function saveFile(file: Blob, filename: string) {
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.append(link)

  try {
    link.click()
  } finally {
    link.remove()
    // Give the browser time to start reading the URL before revoking it.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
}
