// Data kontak dan identitas. Ubah di sini, seluruh web ikut berubah.
export const site = {
  name: "muti dev",
  owner: "Satrio Bisma",
  // Setelah domain siap, isi NEXT_PUBLIC_SITE_URL di pengaturan hosting.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsapp: "6281222551231",
  whatsappDisplay: "+62 812 2255 1231",
  email: "satriobisma1@gmail.com",
  personal: "https://satriobisma.my.id",
  linkedin: "https://www.linkedin.com/in/satriobisma/",
};

export const waLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
