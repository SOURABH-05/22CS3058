import { useState } from "react";
import { TextField, Button, Paper } from "@mui/material";
import { getStats } from "../services/api";
import StatsCard from "../components/StatsCard";

const Stats = () => {
  const [code, setCode] = useState("");
  const [stats, setStats] = useState(null);

  const handleFetch = async () => {
    try {
      const { data } = await getStats(code);
      setStats(data);
    } catch (err) {
      alert(err.response?.data?.message || "Not found");
    }
  };

  return (
    <div>
      <Paper sx={{ p: 3, maxWidth: 500, mx: "auto", mt: 5, textAlign: "center" }}>
        <TextField
          label="Enter Shortcode"
          variant="outlined"
          fullWidth
          value={code}
          onChange={(e) => setCode(e.target.value)}
          sx={{ mb: 2 }}
        />
        <Button variant="contained" onClick={handleFetch} fullWidth>
          Get Stats
        </Button>
      </Paper>
      {stats && <StatsCard stats={stats} />}
    </div>
  );
};

export default Stats;
