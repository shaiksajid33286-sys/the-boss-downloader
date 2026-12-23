const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("THE BOSS DOWNLOADER BACKEND IS WORKING!");
});

app.post("/api/instagram", (req, res) => {
    res.status(501).json({
        error: "Video processing is not connected yet."
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
});
