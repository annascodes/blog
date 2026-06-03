 export const turnToSlug = (text) => {
    if (text)
      return text.toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
        .split(/\s+/)                 // Split by one or more spaces
        .join('-');
    else null
  }