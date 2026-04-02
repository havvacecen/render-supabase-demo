const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { createClient } = require("@supabase/supabase-js");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

app.get("/", (req, res) => {
  res.json({ ok: true, message: "API ayakta" });
});

app.post("/api/personnel", async (req, res) => {
  try {
    const { fullName, birthDate } = req.body;

    if (!fullName || !birthDate) {
      return res.status(400).json({
        ok: false,
        message: "Ad soyad ve doğum tarihi zorunlu"
      });
    }

    const { data, error } = await supabase
      .from("personnel")
      .insert([{ full_name: fullName, birth_date: birthDate }])
      .select();

    if (error) {
      return res.status(500).json({
        ok: false,
        message: error.message
      });
    }

    res.status(201).json({
      ok: true,
      message: "Kayıt oluşturuldu",
      data
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      message: "Sunucu hatası"
    });
  }
});

app.listen(5000, () => {
  console.log("Server çalışıyor: 5000");
});