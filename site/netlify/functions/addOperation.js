const { getAdmin } = require("./_firebaseAdmin");

exports.handler = async (event) => {
  try {
    const admin = getAdmin();
    const db = admin.firestore();

    const { password, denumire, valoare } = JSON.parse(event.body || "{}");

    if (!password || password !== process.env.ADMIN_PASSWORD) {
      return { statusCode: 401, body: "Unauthorized" };
    }

    const den = String(denumire || "").trim();
    const val = Number(valoare);

    if (!den || !Number.isFinite(val) || val <= 0) {
      return { statusCode: 400, body: "Invalid data" };
    }

    // Upsert: evită duplicate după denumire
    const q = await db.collection("operatii").where("denumire", "==", den).limit(1).get();
    if (!q.empty) {
      await db.collection("operatii").doc(q.docs[0].id).set(
        { denumire: den, valoare: val },
        { merge: true }
      );
      return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ok: true, updated: true }),
      };
    }

    await db.collection("operatii").add({ denumire: den, valoare: val });

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: true, created: true }),
    };
  } catch (e) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: String(e) }),
    };
  }
};
