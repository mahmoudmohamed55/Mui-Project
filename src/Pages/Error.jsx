import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
        color: "text.primary",
        textAlign: "center",
      }}
    >
      <Typography variant="h2" sx={{ mb: 2 }}>
        404😈
      </Typography>
      <Typography variant="h5" sx={{ mb: 3 }}>
        الصفحة غير موجودة 😢
      </Typography>
      <Button variant="contained" component={Link} to="/">
        ارجع للرئيسية
      </Button>
    </Box>
  );
}
