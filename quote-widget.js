function buildQuoteLink(phone, { name, service, details }) {
  const digits = String(phone).trim().replace(/[\s()+-]/g, "");
  if (!/^[1-9]\d{7,14}$/.test(digits)) {
    throw new Error("Enter a business WhatsApp number with country code, e.g. 91 followed by the number.");
  }
  const customer = String(name ?? "").trim();
  const request = String(details ?? "").trim();
  if (!customer || !request) throw new Error("Enter your name and tell us what you need.");
  const message = ["Hi, I'd like a quote.", "Name: " + customer, "Service: " + String(service ?? "Other"), "Details: " + request].join("\n");
  return "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
}

if (typeof module === "object" && module.exports) module.exports = { buildQuoteLink };

