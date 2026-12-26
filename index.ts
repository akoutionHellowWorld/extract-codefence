export const extractCodefence = (text: string) => {
  const opening = /```(?:tsx?|typescript)?/.exec(text)
  if (!opening) return undefined

  const body = text.slice(opening.index + opening[0].length)
  // Keep inline fences, but only close a multiline block on a fence-only line.
  const end = /^[^\r\n]*```/.test(body)
    ? body.indexOf("```")
    : body.search(/^[ \t]*`{3,}[ \t]*$/m)
  return end === -1 ? undefined : body.slice(0, end).trim()
}
