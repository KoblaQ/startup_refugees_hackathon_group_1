import {
  AppBar,
  Box,
  Typography,
  Button,
  CssBaseline,
  GlobalStyles,
  Container,
  Paper,
} from "@mui/material";
import ChatWidget from "./components/ChatWidget.jsx";

const logoSrc =
  "https://startuprefugees.com/wp-content/uploads/2023/01/cropped-startup_refugees_logo-1.png";
const heroImg =
  "https://startuprefugees.com/wp-content/uploads/2023/05/Preview_Startup_Refugees_portrait_Helmikuu_545.jpg";

const APPBAR_H = 84;
const APPBAR_H_M = 56;

export default function App() {
  return (
    <>
      <CssBaseline />
      <GlobalStyles
        styles={{
          "html, body, #root": { height: "100%" },
          body: { overflow: "hidden" },
        }}
      />

      <AppBar
        position="fixed"
        sx={{ bgcolor: "#000", color: "#fff" }}
        elevation={0}
      >
        <Container
          maxWidth="md"
          sx={{
            minHeight: { xs: APPBAR_H_M, sm: APPBAR_H },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            py: 0,
          }}
        >
          <Box
            component="img"
            src={logoSrc}
            alt="Startup Refugees"
            sx={{ height: 66, width: "auto" }}
          />

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1, sm: 2.5 },
              ml: { xs: 2, sm: 6 },
            }}
          >
            <Button color="inherit" size="small">
              Get support
            </Button>
            <Button color="inherit" size="small">
              Get involved
            </Button>
            <Button color="inherit" size="small">
              Services
            </Button>
            <Button color="inherit" size="small">
              About us
            </Button>
          </Box>
        </Container>
      </AppBar>

      <Box
        sx={{
          height: {
            xs: `calc(100dvh - ${APPBAR_H_M}px)`,
            sm: `calc(100dvh - ${APPBAR_H}px)`,
          },
          mt: { xs: `${APPBAR_H_M}px`, sm: `${APPBAR_H}px` },
          position: "relative",
          backgroundImage: `url(${heroImg})`,
          backgroundSize: " cover",
          backgroundPosition: "center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.35) 100%)",
          }}
        />

        <Container
          maxWidth="md"
          sx={{
            position: "relative",
            height: "100%",
            display: "grid",
            placeItems: "center",
            textAlign: "center",
            color: "white",
            px: 2,
          }}
        >
          <Paper
            elevation={0}
            sx={{
              p: { xs: 1, sm: 2 },
              bgcolor: "transparent",
              color: "inherit",
            }}
          >
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: 28, sm: 42, md: 56 },
                fontWeight: 800,
                lineHeight: 1.15,
              }}
            >
              Startup Refugees: Celebrating 10 Years of Impact!
            </Typography>
          </Paper>
        </Container>
      </Box>

      <ChatWidget />
    </>
  );
}
