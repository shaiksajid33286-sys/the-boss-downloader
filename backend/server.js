const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("THE BOSS DOWNLOADER BACKEND IS WORKING!");
});

app.post("/api/instagram", async (req, res) => {
  try {
    const { url } = req.body;

    if (!url || !url.includes("instagram.com")) {
      return res.status(400).json({
        error: "Please enter a valid public Instagram URL."
      });
    }

    if (!process.env.RAPIDAPI_KEY) {
      return res.status(500).json({
        error: "RapidAPI key is not configured."
      });
    }

    const apiUrl = new URL(
      "https://instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com/fetch"
    );

    apiUrl.searchParams.set("url", url);

    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "x-rapidapi-key": process.env.RAPIDAPI_KEY,
        "x-rapidapi-host":'507d9005b3msh2250e40aafb378ep186711jsn21a774a45479',
          "instagram-downloader-download-instagram-videos-stories1.p.rapidapi.com"
      }
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);

  } catch (error) {
    res.status(500).json({
      error: "Unable to process this Instagram link."
    });
  }
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
