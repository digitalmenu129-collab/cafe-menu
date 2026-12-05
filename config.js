/* =====================================================================
   config.js  -  the ONLY file you need to edit.
   Used by both index.html (customers) and admin.html (you).
   Keep the quotation marks "" around every value.
   ===================================================================== */

/* 1) FIREBASE
   Firebase console > Project settings (gear icon) > "Your apps" > Web app
   > copy the values from "firebaseConfig" and paste them below. */
export const firebaseConfig = {
  apiKey: "AIzaSyDcTEG0ObIsjxfV9ZXIQzTIXLE9hb7zCXA",
  authDomain: "pramod-pizza-point-da065.firebaseapp.com",
  projectId: "pramod-pizza-point-da065",
  storageBucket: "pramod-pizza-point-da065.firebasestorage.app",
  messagingSenderId: "813734516915",
  appId: "1:813734516915:web:ab65c376f0a5abb37678c6"
};

/* 2) CLOUDINARY (for dish photos)
   cloudName    : shown at the top of your Cloudinary dashboard
   uploadPreset : Settings > Upload > Upload presets (signing mode: Unsigned) */
export const cloudinary = {
  cloudName: "bnvmupwl",
  uploadPreset: "cafe-menu"
};

/* 3) ADMIN LOGIN
   Must be the same email as the user you created in Firebase >
   Authentication > Users (and the one in your Firestore rules).
   On the admin page you only type the password. */
export const adminEmail = "digitalmenu129@gmail.com";

/* 4) DEFAULT SETTINGS
   Shown until you save your own values in Admin > Settings.
   After that, the values saved in Admin win. */
export const defaultSettings = {
  cafeName: "Pramod Pizza Point",
  logoUrl: "",                        // link to your logo image (optional)
  upiId: "8827275964@ybl",            // your UPI ID, e.g. name@bank
  whatsapp: "918827275964",           // with country code, e.g. 919876543210
  offerText: "",                      // text of the offers banner
  offerOn: false,                     // true = show the banner
  openingMessage: "Fresh and hot, made to order",
  currency: "₹",
  acceptingOrders: true,              // false = menu visible, ordering paused
  chargePercent: 0,                   // GST / service charge in %, 0 = none
  chargeLabel: "GST"                  // name shown for that charge
};

/* 5) COLORS (use any hex color, e.g. from https://htmlcolorcodes.com)
   green  : header, buttons, tabs
   accent : offers banner, highlights
   bg     : page background
   text   : main text */
export const theme = {
  green: "#1F4D3A",
  accent: "#F2A900",
  bg: "#FBFAF5",
  text: "#23201B"
};
