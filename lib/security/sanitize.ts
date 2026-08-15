const SCRIPT_REGEX = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi;
const EVENT_HANDLER_REGEX = /\son\w+="[^"]*"/gi;
const JAVASCRIPT_URL_REGEX = /javascript:/gi;

export function sanitizeHtml(input: string) {
  return input.replace(SCRIPT_REGEX, "").replace(EVENT_HANDLER_REGEX, "").replace(JAVASCRIPT_URL_REGEX, "");
}

export function sanitizePlainText(input: string) {
  return input.replace(/[<>]/g, "").trim();
}
