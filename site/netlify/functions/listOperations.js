const { getAdmin } = require("./_firebaseAdmin");

exports.handler = async () => {
  try {
    const admin = getAdmin();
    const db = admin.firestore();

    const snap = await db.collection("operatii").orderBy("denumire").get();
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      },
      body: JSON.stringify(items),
    };
  } catch (e) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: String(e) }),
    };
  }
};
