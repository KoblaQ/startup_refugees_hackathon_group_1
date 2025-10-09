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
        sx={{ position: "fixed", right: 20, bottom: 20, zIndex: 1300 }}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? <CloseIcon /> : <ChatBubbleOutlineIcon />}
      </Fab>

      {open && (
        <Paper
          elevation={12}
          sx={{
            position: "fixed",
            right: 20,
            bottom: 88,
            width: { xs: "92vw", sm: 380 },
            maxHeight: "80vh",
            display: "flex",
            flexDirection: "column",
            borderRadius: 2,
            overflow: "hidden",
            zIndex: 1299,
          }}
        >
          <Box
            sx={{
              px: 2,
              py: 1.25,
              bgcolor: "grey.100",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography variant="subtitle1" fontWeight={700}>
              Startup Refugees — Assistant (Prototype)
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
                  onClick={() => setStep("career")}
                >
                  1) Career Support
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => setStep("business")}
                >
                  2) Business Support
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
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
                <Paper variant="outlined" sx={{ p: 1.25, bgcolor: "grey.50" }}>
                  <Typography variant="body2">
                    Great — let’s start with Career Support. Quick actions:
                  </Typography>
                </Paper>

                <Button fullWidth variant="contained" color="primary">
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
