export const site = {
  name: "Abdishakoor Hassan",
  city: "Nairobi, Kenya",
  email: "abdishakoor145@gmail.com",
  phone: "+254 722 280781",
  whatsapp: "254722280781",
  github: "https://github.com/abdishakoorx",
  linkedin: "https://www.linkedin.com/in/abdishakoorx/",
  cv: "/ABDISHAKOOR-HASSAN-CV.pdf",
};

export function whatsappLink(message) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
