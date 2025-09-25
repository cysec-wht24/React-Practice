const express = require('express');
const cors = require('cors');
const app = express();
const port = 4000;

app.use(cors({
  origin: "http://localhost:3000"
}));

const charecters = [
    "Zeus", "Poseidon", "Hades", "Apollo", "Ares",
    "Odin", "Thor", "Loki", "Freya", "Heimdall",
    "Ra", "Anubis", "Osiris", "Isis", "Horus",
    "Vishnu", "Shiva", "Brahma", "Durga", "Kali"
];

function getRandomCharecter(n) {
    const shuffled = [...charecters].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, n);
}

// API endpoint
app.get("/api/gods", (req, res) => {
    const n = parseInt(req.query.n);
    res.json({ gods: getRandomCharecter(n) });
});

app.get("/", (req, res) => {
  res.send("Welcome to the PSL God API! Try /api/gods for random names.");
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
})