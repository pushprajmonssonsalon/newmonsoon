// Temporarily hidden from public salon pages. Update this list when the contact
// number is corrected; the original API/database records remain unchanged.
const hiddenPhoneNumbers = new Set(["9315743367"]);

export function isHiddenPublicPhone(value) {
  return hiddenPhoneNumbers.has(String(value ?? "").replace(/\D/g, "").slice(-10));
}

export function publicSalonContact(salon) {
  if (!salon || typeof salon !== "object") return salon;
  const primaryFields = ["phone", "phoneNumber", "contactNumber"];
  const hidePrimary = isHiddenPublicPhone(salon.phone || salon.phoneNumber || salon.contactNumber);
  const publicSalon = { ...salon };
  if (hidePrimary) publicSalon.hidePhoneContact = true;
  for (const field of [...primaryFields, "telephone", "mobileNumber", "whatsapp", "whatsappNumber"]) {
    // Hide the full contact entry rather than falling back to a different number.
    if ((hidePrimary && primaryFields.includes(field)) || isHiddenPublicPhone(salon[field])) {
      publicSalon[field] = null;
    }
  }
  return publicSalon;
}
