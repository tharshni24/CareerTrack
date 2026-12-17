// Treat the user's search text as plain text, not as a regular expression
export default function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
