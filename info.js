export default function handler(req, res) {
  const { uid } = req.query;

  if (!uid) {
    return res.status(400).json({ error: "يرجى إدخال uid في الرابط مثل /info?uid=123456" });
  }

  // معلومات تجريبية
  const data = {
    uid,
    name: "GTX Firas",
    level: 75,
    rank: "Heroic",
    region: "MENA",
    clan: "GTX TEAM VIP",
    created_by: "FIRAS"
  };

  res.status(200).json(data);
}