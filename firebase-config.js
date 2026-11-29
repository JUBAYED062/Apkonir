window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyB-f4xZet-mhuFHw76sq5kn-AAs0TV9c5I",
  authDomain: "appghor-bc43e.firebaseapp.com",
  projectId: "appghor-bc43e",
  messagingSenderId: "131852922833",
  appId: "1:131852922833:web:0feb1ef9820d3f4272faf0"
};
// Put your admin Gmail below (the one you will use to add apps)
window.ADMIN_EMAIL = "jubayedking062@gmail.com";

// Payment details for sponsored listings (edit these)
window.PAY = {
  bkash: "01822680961",
  nagad: "",
  currency: "BDT",
  prices: { "7": 200, "30": 600 }
};

// Emergency switch: set to false to let everyone download without logging in
// (use this if Firebase ever stops working).
window.REQUIRE_LOGIN = true;

// Optional: paste Google Form links here to collect app requests / submissions
// without Firebase. Leave empty to use the built-in forms.
window.FORMS = { request: "", submit: "" };
