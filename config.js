// ============================================================
//  config.js  -  the ONLY file you need to edit in the code.
//  Firebase is filled in. Still to set: staffEmail, upiId and whatsapp.
//  Everything else is already set for Pramod Pizza Point.
// ============================================================

// ---- 1. Firebase: Project settings (gear) > Your apps > Web app > firebaseConfig
// (These values are public by design. Security comes from firestore.rules.)
export const firebaseConfig = {
  apiKey: "AIzaSyDcTEG0ObIsjxfV9ZXIQzTIXLE9hb7zCXA",
  authDomain: "pramod-pizza-point-da065.firebaseapp.com",
  projectId: "pramod-pizza-point-da065",
  storageBucket: "pramod-pizza-point-da065.firebasestorage.app",
  messagingSenderId: "813734516915",
  appId: "1:813734516915:web:ab65c376f0a5abb37678c6"
};

// ---- 2. Cloudinary (only used for the optional "upload photo" button;
//         Google Drive image links work without it)
export const cloudinary = {
  cloudName: "bnvmupwl",
  uploadPreset: "cafe-menu"
};

// ---- 3. Logins (the emails you created in Firebase > Authentication > Users).
// People only type a password: the owner password opens everything, the staff
// password opens Orders, Kitchen and calls only. Both emails must also be in firestore.rules.
export const adminEmail = "digitalmenu129@gmail.com";       // owner
export const staffEmail = "staff@yourcafe.com";             // <<< CHANGE to your staff email

// ---- 4. Starting values. After the first login, change these in admin > Settings
// (the online values then replace these).
export const defaultSettings = {
  cafeName: "Pramod Pizza Point",
  logoUrl: "",                         // paste a Google Drive / image link
  upiId: "yourname@upi",               // <<< your real UPI ID
  upiMcc: "5812",                      // merchant code: 5812 = restaurant (clear it if your UPI app rejects the QR)
  whatsapp: "919999999999",            // <<< your WhatsApp: country code + number, digits only
  countryCode: "91",                   // used for sending bills to customers
  openingMsg: "Fresh and hot, made to order",
  openFrom: "",                        // e.g. "10:00" (empty = always open)
  openTo: "",                          // e.g. "23:00"
  currency: "₹",
  acceptingOrders: true,
  chargePct: 0,                        // GST / service charge in %, 0 = none
  chargeLabel: "GST"
};
