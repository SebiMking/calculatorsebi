const admin = require("firebase-admin");

let inited = false;

function getAdmin() {
  if (!inited) {
    const json = process.env.FIREBASE_SERVICE_ACCOUNT;
    if (!json) throw new Error("Missing FIREBASE_SERVICE_ACCOUNT env var");

    const serviceAccount = JSON.parse(json);

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });

    inited = true;
  }
  return admin;
}

module.exports = { getAdmin };
