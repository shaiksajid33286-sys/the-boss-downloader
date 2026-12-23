const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: "https://shaiksajid33286-sys.github.io"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "THE BOSS DOWNLOADER backend is running!"
    });
});

app.post("/api/instagram", (req, res) => {
    res.status(501).json({
        error: "Video processing service is not connected yet."
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("Backend running on port " + PORT);
});
