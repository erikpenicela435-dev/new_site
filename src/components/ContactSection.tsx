import type { FC } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TelegramIcon from "@mui/icons-material/Telegram";
import { useSiteConfig } from "../context/SiteConfigContext";

const ContactSection: FC = () => {
  const { telegramUsername } = useSiteConfig();

  const handleTelegramClick = () => {
    if (telegramUsername) {
      const telegramUrl = `https://t.me/${telegramUsername.replace("@", "")}`;
      window.open(telegramUrl, "_blank");
    }
  };

  return (
    <Box
      sx={{
        py: 8,
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "#000000"
            : "linear-gradient(160deg, rgba(240,253,244,0) 0%, rgba(16,185,129,0.06) 50%, rgba(240,253,244,0) 100%)",
      }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            position: "relative",
            p: { xs: 3, sm: 5 },
            textAlign: "center",
            borderRadius: "20px",
            overflow: "hidden",
            // Glass effect
            background: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(255,255,255,0.04)"
                : "rgba(255,255,255,0.75)",
            backdropFilter: "blur(24px) saturate(160%)",
            WebkitBackdropFilter: "blur(24px) saturate(160%)",
            border: (theme) =>
              theme.palette.mode === "dark"
                ? "1px solid rgba(16,185,129,0.22)"
                : "1px solid rgba(16,185,129,0.28)",
            boxShadow: (theme) =>
              theme.palette.mode === "dark"
                ? "0 8px 40px rgba(0,0,0,0.55), 0 0 0 1px rgba(16,185,129,0.06) inset"
                : "0 8px 32px rgba(16,185,129,0.12)",
            // Subtle top glow line
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "55%",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, #10b981, transparent)",
            },
          }}
        >
          {/* Decorative emerald glow */}
          <Box
            sx={{
              position: "absolute",
              top: "-60px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <Typography
            variant="h5"
            component="h2"
            gutterBottom
            sx={{
              fontWeight: 700,
              background: (theme) =>
                theme.palette.mode === "dark"
                  ? "linear-gradient(90deg, #34d399 0%, #a7f3d0 100%)"
                  : "linear-gradient(90deg, #047857 0%, #10b981 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 1.5,
            }}
          >
            VIP Content & Full Library Access
          </Typography>

          <Typography
            variant="body1"
            sx={{
              mb: 4,
              color: (theme) =>
                theme.palette.mode === "dark"
                  ? "rgba(167,243,208,0.7)"
                  : "rgba(5,46,22,0.65)",
              maxWidth: 480,
              mx: "auto",
              lineHeight: 1.7,
            }}
          >
            Get in touch for exclusive access to premium videos and our complete
            content library. Your privacy is our priority.
          </Typography>

          <Button
            variant="contained"
            size="large"
            startIcon={<TelegramIcon />}
            onClick={handleTelegramClick}
            sx={{
              px: 5,
              py: 1.6,
              fontSize: "1rem",
              fontWeight: 700,
              letterSpacing: 0.5,
              borderRadius: "10px",
              background: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
              boxShadow: "0 6px 24px rgba(16,185,129,0.4)",
              color: "#fff",
              transition: "all 0.25s ease",
              "&:hover": {
                background: "linear-gradient(135deg, #047857 0%, #059669 100%)",
                boxShadow: "0 10px 32px rgba(16,185,129,0.5)",
                transform: "translateY(-2px)",
              },
              "&:active": {
                transform: "translateY(0)",
              },
            }}
          >
            Contact via Telegram
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default ContactSection;
