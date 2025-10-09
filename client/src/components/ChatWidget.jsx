import * as React from "react";
import {
  Box,
  Paper,
  IconButton,
  Typography,
  Button,
  Stack,
  Divider,
  Fab,
} from "@mui/material";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import CloseIcon from "@mui/icons-material/Close";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

export default function ChatWidget() {
  const [open, setOpen] = React.useState(true);
  const [step, setStep] = React.useState("root");

  return (
    <>
      <Fab
        color="primary"
        onClick={() => setOpen((v) => !v)}
        sx={{
          position: "fixed",
          right: 20,
          bottom: 20,
          zIndex: 1300,
          boxShadow: "0 12px 30px rgba(0,0,0,.18)",
        }}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? <CloseIcon /> : <ChatBubbleOutlineIcon />}
      </Fab>

      {open && (
        <Paper
          elevation={0}
          sx={{
            position: "fixed",
            right: 20,
            bottom: 88,
            width: { xs: "92vw", sm: 420 },
            maxHeight: "78vh",
            display: "flex",
            flexDirection: "column",
            borderRadius: 3,
            overflow: "hidden",
            border: "1px solid rgba(233,164,138,.45)", // теплая рамка
            boxShadow: "0 20px 50px rgba(0,0,0,.20)", // мягкая тень
            backdropFilter: "saturate(120%) blur(4px)",
            backgroundColor: "#fff",
            zIndex: 1299,
          }}
        >
          <Box
            sx={{
              px: 2,
              py: 1.75,
              bgcolor: "#fff",
              borderBottom: "1px solid rgba(233,164,138,.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography variant="subtitle1" fontWeight={800}>
              Startup Refugees — Assistant
            </Typography>
            <IconButton size="small" onClick={() => setOpen(false)}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>

          <Box sx={{ p: 1.5, overflow: "auto" }}>
            {step === "root" && (
              <Stack spacing={1.25}>
                <Paper variant="outlined" sx={{ p: 1.25, bgcolor: "grey.50" }}>
                  <Typography variant="body2">
                    Welcome! How can we help you today? Choose one:
                  </Typography>
                </Paper>

                <Button
                  fullWidth
                  variant="outlined"
                  color="primary"
                  sx={{
                    py: 1.2,
                    textTransform: "uppercase",
                    borderWidth: 2,
                    borderColor: "rgba(233,164,138,.8)",
                    "&:hover": {
                      backgroundColor: "rgba(233,164,138,.10)",
                      borderColor: "rgba(233,164,138,1)",
                    },
                  }}
                  onClick={() => setStep("career")}
                >
                  1) Career Support
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  color="primary"
                  sx={{
                    py: 1.2,
                    textTransform: "uppercase",
                    borderWidth: 2,
                    borderColor: "rgba(233,164,138,.8)",
                    "&:hover": {
                      backgroundColor: "rgba(233,164,138,.10)",
                      borderColor: "rgba(233,164,138,1)",
                    },
                  }}
                  onClick={() => setStep("business")}
                >
                  2) Business Support
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  color="primary"
                  sx={{
                    py: 1.2,
                    textTransform: "uppercase",
                    borderWidth: 2,
                    borderColor: "rgba(233,164,138,.8)",
                    "&:hover": {
                      backgroundColor: "rgba(233,164,138,.10)",
                      borderColor: "rgba(233,164,138,1)",
                    },
                  }}
                  onClick={() => setStep("skills")}
                >
                  3) Skills Development
                </Button>

                <Typography variant="caption" color="text.secondary">
                  Note: only “Career Support” has actions in this prototype.
                </Typography>
              </Stack>
            )}

            {step === "career" && (
              <Stack spacing={1.25}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 1.25,
                    bgcolor: "#FFF7F3", // очень светлый персиковый
                    borderColor: "rgba(233,164,138,.6)",
                  }}
                >
                  <Typography variant="body2">
                    Welcome! How can we help you today? Choose one:
                  </Typography>
                </Paper>

                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  sx={{ py: 1.1, fontWeight: 800 }}
                >
                  • Do I have right to work in Finland?
                </Button>

                <Button fullWidth variant="outlined">
                  • Book CV / career coaching
                </Button>

                <Button fullWidth variant="outlined">
                  • Upcoming trainings & events
                </Button>

                <Divider />

                <Button
                  fullWidth
                  variant="text"
                  endIcon={<OpenInNewIcon />}
                  href="https://startuprefugees.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open main site
                </Button>
              </Stack>
            )}

            {step !== "root" && (
              <Box sx={{ pt: 1 }}>
                <Button onClick={() => setStep("root")} size="small">
                  ← Back
                </Button>
              </Box>
            )}
          </Box>
        </Paper>
      )}
    </>
  );
}
