// Only canonical provider names cross the boundary into analytics and forms.
const providers = new Map([
  ["chatgpt.com", "chatgpt"],
  ["chat.openai.com", "chatgpt"],
  ["perplexity.ai", "perplexity"],
  ["claude.ai", "claude"],
  ["gemini.google.com", "gemini"],
  ["copilot.microsoft.com", "copilot"],
  ["grok.com", "grok"],
]);

function provider(value: string) {
  const name = value.trim().toLowerCase();
  for (const [domain, label] of providers) {
    if (name === label || name === domain || name.endsWith("." + domain))
      return label;
  }
  return null;
}

const storageKey = "kelp.aiReferral";
const timeout = 30 * 60 * 1000;

export function resolveReferral(
  page: URL,
  referrer: string,
  stored: string | null,
  now: number,
) {
  const source = page.searchParams.get("utm_source");
  const from = URL.canParse(referrer) ? new URL(referrer) : null;
  const external = from && from.origin !== page.origin;
  if (
    source ||
    external ||
    ["utm_medium", "utm_campaign", "gclid", "msclkid"].some((key) =>
      page.searchParams.has(key),
    )
  ) {
    const label = source
      ? provider(source)
      : external
        ? provider(from.hostname)
        : null;
    return label ? { label, arrival: true } : null;
  }
  const [label, timestamp] = stored?.split("|") ?? [];
  const age = now - Number(timestamp);
  return label && provider(label) === label && age >= 0 && age < timeout
    ? { label, arrival: false }
    : null;
}

let current: ReturnType<typeof resolveReferral> = null;
let lastActivity = 0;

export function updateReferral(initial: boolean) {
  const now = Date.now();
  let stored = current && current.label + "|" + lastActivity;
  try {
    if (initial) stored = sessionStorage.getItem(storageKey);
  } catch {
    /* Storage is optional. */
  }
  current = resolveReferral(
    new URL(location.href),
    initial ? document.referrer : "",
    stored,
    now,
  );
  lastActivity = now;
  try {
    if (current) sessionStorage.setItem(storageKey, current.label + "|" + now);
    else sessionStorage.removeItem(storageKey);
  } catch {
    /* Continue with in-memory attribution. */
  }
  if (current?.arrival) trackAI("ai_referral");
  if (location.pathname === "/contact/") trackAI("ai_contact_view");
}

export function aiSource() {
  return current && Date.now() - lastActivity < timeout ? current.label : "";
}

export function trackAI(
  event:
    | "ai_referral"
    | "ai_contact_view"
    | "ai_phone_click"
    | "ai_email_click"
    | "ai_package_inquiry",
) {
  const ai_source = aiSource();
  if (!ai_source) return;
  const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
  analytics.gtag?.("event", event, { ai_source });
}

export function tagMeeting(container?: HTMLElement | null) {
  const source = aiSource();
  if (!container?.dataset.src || !source) return;
  const url = new URL(container.dataset.src);
  if (url.searchParams.has("utm_source")) return;
  url.searchParams.set("utm_source", source);
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "ai_referral");
  container.dataset.src = url.href;
}
