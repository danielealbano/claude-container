export function searchTerms(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean)
}

export function matchesTerms(terms: string[], text: string): boolean {
  const lowered = text.toLowerCase()
  return terms.every((term) => lowered.includes(term))
}
