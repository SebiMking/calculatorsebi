const { getAdmin } = require("./_firebaseAdmin");

exports.handler = async (event) => {
  try {
    const admin = getAdmin();
    const db = admin.firestore();

    const { password, id } = JSON.parse(event.body || "{}");

    if (!password || password !== process.env.ADMIN_PASSWORD) {
      return { statusCode: 401, body: "Unauthorized" };
    }

    if (!id) return { statusCode: 400, body: "Missing id" };

    await db.collection("operatii").doc(id).delete();

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: true }),
    };
  } catch (e) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: String(e) }),
    };
  }
};
