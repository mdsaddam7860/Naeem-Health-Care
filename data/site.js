// Contact details and links. Change them here and every page updates.
export const site = {
  frontDesk: "7352992367",
  whatsappAlt: "7281914905",
  phone: "6204003105",
  email: "naeemhealthcarediagnostic@gmail.com",
  instagram: "https://www.instagram.com/naeemhealthcarelab",
  facebook: "https://www.facebook.com/naeemhealthcarelab/",
  office2: "Chouraha Road, Kasab Tola More, Phulwari Sharif, Patna – 801505",
  mapsUrl:
    "https://www.google.com/maps/place/NAEEM+HEALTH+CARE+DIAGNOSTIC+CENTRE/@25.5776201,85.0699461,17z/data=!3m1!4b1!4m6!3m5!1s0x39f2a944eec83631:0x929c8af324300e7f!8m2!3d25.5776201!4d85.072521!16s%2Fg%2F11zhf3vmwn?entry=ttu",
  mapEmbed:
    "https://maps.google.com/maps?q=25.5776201,85.072521&z=17&output=embed",
  disclaimer:
    "The information on this website is general and is not medical advice. Tests should be done on a doctor's advice, and results should be discussed with your doctor.",
};

// To use a real photo: put it in public/assets/ and write its path here, e.g. 'assets/hero.jpg'
export const photos = { hero: null, homecare: null, nursing: null, lab: null };

export const labs = [
  { name: "Naeem Health Care", ready: true },
  { name: "Thyrocare", ready: true },
  { name: "Medanta Labs", ready: false },
  { name: "Dr Lal PathLabs", ready: false },
  { name: "Tata 1mg", ready: false },
];

export const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";
export const asset = (path) => (preview ? path : "/" + path);
export const wa = (message, number = site.frontDesk) =>
  `https://wa.me/91${number}?text=${encodeURIComponent(message)}`;
export const bookUrl = wa("Hello NHC, I want to book a test / nursing service");
export const rupee = (n) => "₹" + n.toLocaleString("en-IN");
