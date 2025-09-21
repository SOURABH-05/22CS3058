import { useState } from "react";
import { TextField, Button, Paper, Typography } from "@mui/material";
import { shortenUrl } from "../services/api";

const ShortenForm = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await shortenUrl({ url });
      setShortUrl(data.shortLink);
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 500, mx: "auto", mt: 5, textAlign: "center" }}>
      <Typography variant="h6" gutterBottom>
        Enter a URL to shorten
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Paste your URL"
          variant="outlined"
          fullWidth
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          sx={{ mb: 2 }}
        />
        <Button type="submit" variant="contained" color="primary" fullWidth>
          Shorten
        </Button>
      </form>
      {shortUrl && (
        <Typography variant="body1" sx={{ mt: 2 }}>
          Shortened URL:{" "}
          <a href={shortUrl} target="_blank" rel="noreferrer">
            {shortUrl}
          </a>
        </Typography>
      )}
    </Paper>
  );
};

export default ShortenForm;
