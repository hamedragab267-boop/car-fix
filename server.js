const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/diagnose", (req, res) => {
    const p = req.body.problem;

    if (p === "start") {
        return res.json({ result: "🔧 بطارية أو مارش" });
    }

    if (p === "heat") {
        return res.json({ result: "🔥 ردياتير أو مروحة" });
    }

    if (p === "sound") {
        return res.json({ result: "🔊 عفشة أو فرامل" });
    }

    res.json({ result: "اختار مشكلة" });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});