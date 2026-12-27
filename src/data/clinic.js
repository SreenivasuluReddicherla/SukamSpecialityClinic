export const clinicAddress = "50 Feet Road, Katriguppe Water Tank Circle, BSK 3rd Stage, 3rd Phase, Opposite SBI, Bengaluru, Karnataka 560085";
export const clinicWhatsApp = "919108108980";

export function whatsappRequestUrl(message) {
  return "https://wa.me/" + clinicWhatsApp + "?text=" + encodeURIComponent(message);
}

export function appointmentMobile(input) {
  const number = input.replace(/[\s()-]/g, "").replace(/^(?:\+91|91)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(number) ? number : "";
}
