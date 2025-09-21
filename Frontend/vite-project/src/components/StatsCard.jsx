import { Card, CardContent, Typography } from "@mui/material";

const StatsCard = ({ stats }) => {
  return (
    <Card sx={{ mt: 4, maxWidth: 500, mx: "auto" }}>
      <CardContent>
        <Typography variant="h6">📊 URL Stats</Typography>
        <Typography>Original URL: {stats.originalUrl}</Typography>
        <Typography>Shortcode: {stats.shortCode}</Typography>
        <Typography>Total Clicks: {stats.totalClicks}</Typography>
        <Typography>Expiry: {new Date(stats.expiry).toLocaleString()}</Typography>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
