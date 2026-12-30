// ============================================================
//  config.js  -  the ONLY file you need to edit in the code.
//  Replace the 3 values marked  <<< PASTE  (copy them from your old
//  config.js or Firebase > Project settings > Your apps > Web app).
// ============================================================

export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",                              // <<< PASTE
  authDomain: "pramod-pizza-point-da065.firebaseapp.com",
  projectId: "pramod-pizza-point-da065",
  storageBucket: "pramod-pizza-point-da065.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",                 // <<< PASTE
  appId: "PASTE_APP_ID"                                 // <<< PASTE
};

export const cloudinary = {
  cloudName: "bnvmupwl",
  uploadPreset: "cafe-menu"
};

// Owner login email (already created in Firebase). Staff login email: create it in
// Firebase > Authentication > Users. Both must match the emails in firestore.rules.
export const adminEmail = "digitalmenu129@gmail.com";
export const staffEmail = "staff@yourcafe.com";         // <<< change to your staff email

// Starting values; after first use change them in admin > Settings.
export const defaultSettings = {
  cafeName: "Pramod Pizza Point",
  logoUrl: "",
  upiId: "yourname@upi",
  upiMcc: "5812",
  whatsapp: "919999999999",
  openingMsg: "Fresh and hot, made to order",
  currency: "₹",
  acceptingOrders: true,
  chargePct: 0,
  chargeLabel: "GST"
};
