/** A checkbox text as the client reads it: "[label](href)" becomes "label". */
export function checkboxText(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1');
}
