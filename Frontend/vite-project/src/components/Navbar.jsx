import { AppBar, Toolbar, Typography } from "@mui/material";

const Navbar = () => {
  return (
    <AppBar position="static" sx={{ bgcolor: "#2563eb" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          🔗 URL Shortener
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
