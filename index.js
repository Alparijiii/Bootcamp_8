import express from "express";
const app = express()
const port = 4000

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: "Halo! Selamat datang di Identitas Diri Digital saya.",
    purpose: "Ini adalah kerangka dasar identitas diri menggunakan Express.js."
  });
});

app.get('/about', (req, res) => {
  res.json({
    name: "Anonymous",
    title: "Pengacara",
    bio: "Pengangguran Banyak Acara",
    skills: ["Makan, Bernafas"] 
  });
});

app.get('/contact', (req, res) => {
  res.json({
    email: "apaaja@gmail.com",
  });
});

app.use((req, res, next) => {
  res.status(404).json({
    error: "404 Not Found",
    message: `Rute '${req.url}' tidak ditemukan di server ini.`
  });
});

app.listen(port, () => {
  console.log(`Aplikasi identitas diri berjalan di http://localhost:${port}`);
});