export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const response = await fetch("https://smmrasyen.com/api/v2", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        key: process.env.SMM_API_KEY,
        action: "services"
      })
    });

    const data = await response.json();
    return res.status(response.ok ? 200 : 502).json(data);
  } catch (error) {
    return res.status(500).json({ error: "API bağlantı hatası" });
  }
}
