// =========================
// 📞 WHATSAPP CONFIG
// =========================
const WA_NUMBER_MAIN = "60122424533";

// =========================
// 🔗 GENERATE WHATSAPP LINK
// =========================
export function getWaLink(message, _target = "main") {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WA_NUMBER_MAIN}?text=${encoded}`;
}
