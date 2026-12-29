const newline = /\r\n|[\r\n\u0085\u2028\u2029]/
export function splitLines(text: string) {
  return text.split(newline)
}
export function countIdentifiers(lines: readonly string[]) {
  return lines.reduce((count, line) => count + (line.trim() ? 1 : 0), 0)
}
export function normalize(text: string) {
  const value = text.trim()
  // Avoid expansions like ß → SS and never fold a non-ASCII lookalike.
  return /^\p{ASCII}*$/u.test(value)
    ? value.toUpperCase()
    : value.replace(/[a-z]+/g, (part) => part.toUpperCase())
}
export function lengthOf(value: string) {
  if (!/[\uD800-\uDBFF]/.test(value)) return value.length
  let length = 0
  for (let i = 0; i < value.length; i++) {
    length++
    if (value.codePointAt(i)! > 0xffff) i++
  }
  return length
}
