import type { FC } from "react";
import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { useTheme } from "@mui/material/styles";
import { useSiteConfig } from "../context/SiteConfigContext";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Button from "@mui/material/Button";
import WarningIcon from "@mui/icons-material/Warning";
import Divider from "@mui/material/Divider";
import SettingsIcon from "@mui/icons-material/Settings";

const EMERALD = {
  300: "#6ee7b7",
  400: "#34d399",
  500: "#10b981",
  600: "#059669",
  700: "#047857",
  800: "#065f46",
  900: "#064e3b",
};

const Footer: FC = () => {
  const currentYear = new Date().getFullYear();
  const theme = useTheme();
  const { siteName } = useSiteConfig();
  const [showSecretButton, setShowSecretButton] = useState(false);
  const [credentials, setCredentials] = useState({ projectId: "", apiKey: "" });
  const isDark = theme.palette.mode === "dark";

  const handleBuyTemplate = () => {
    window.open("https://t.me/admUnlock", "_blank");
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.altKey && event.key === "s") {
        setShowSecretButton(true);
        setTimeout(() => setShowSecretButton(false), 10000);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const saved = { projectId: "", apiKey: "" };
    setCredentials(saved);
  }, []);

  const handleSecretConfig = () => {
    const projectId = prompt("Digite o Access Key do Wasabi:");
    const apiKey = prompt("Digite a Secret Key do Wasabi:");
    if (projectId && apiKey) {
      localStorage.setItem(
        "wasabi-config",
        JSON.stringify({ projectId, apiKey }),
      );
      setCredentials({ projectId, apiKey });
      alert("Credenciais salvas com sucesso!");
    }
  };

  return (
    <Box
      component="footer"
      sx={{
        pt: 6,
        pb: 4,
        mt: 6,
        background: isDark
          ? "#000000"
          : "linear-gradient(180deg, rgba(240,253,244,0) 0%, #f0fdf4 30%)",
        borderTop: isDark
          ? `1px solid rgba(16,185,129,0.12)`
          : `1px solid rgba(16,185,129,0.2)`,
        color: isDark ? "#e8f5e9" : "#052e16",
        position: "relative",
        "&::before": isDark
          ? {
              content: '""',
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "60%",
              height: "1px",
              background: `linear-gradient(90deg, transparent, ${EMERALD[500]}, transparent)`,
            }
          : {},
      }}
    >
      {/* Age verification disclaimer */}
      <Box
        sx={{
          background: isDark
            ? "rgba(16,185,129,0.06)"
            : "rgba(16,185,129,0.08)",
          p: 1.5,
          mb: 4,
          borderRadius: 1.5,
          display: "flex",
          alignItems: "center",
          maxWidth: 1200,
          mx: "auto",
          border: isDark
            ? `1px solid rgba(16,185,129,0.18)`
            : `1px solid rgba(16,185,129,0.25)`,
          backdropFilter: isDark ? "blur(10px)" : "none",
        }}
      >
        <WarningIcon
          sx={{ color: EMERALD[500], mr: 1.5, fontSize: "1.2rem" }}
        />
        <Typography
          variant="body2"
          sx={{ color: isDark ? "#a7f3d0" : "#065f46", fontSize: "0.85rem" }}
        >
          <strong>AGE VERIFICATION:</strong> Adult content (18+). By accessing
          this site, you confirm you are at least 18 years old.
        </Typography>
      </Box>

      <Container>
        <Grid container spacing={4}>
          {/* Brand */}
          <Grid item xs={12} md={4}>
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  mb: 1.5,
                  background: `linear-gradient(90deg, ${EMERALD[400]} 0%, ${EMERALD[300]} 100%)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block",
                }}
              >
                {siteName}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: isDark
                    ? "rgba(167,243,208,0.65)"
                    : "rgba(5,46,22,0.65)",
                  lineHeight: 1.7,
                }}
              >
                We offer exclusive premium adult content for our users. All
                videos are carefully selected to ensure the highest quality
                viewing experience for our 18+ audience.
              </Typography>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 2,
                color: isDark ? "#e8f5e9" : "#052e16",
              }}
            >
              Quick Links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {[
                { label: "Home", href: "/" },
                { label: "Videos", href: "/videos" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  underline="none"
                  sx={{
                    color: isDark
                      ? "rgba(167,243,208,0.65)"
                      : "rgba(5,46,22,0.6)",
                    fontSize: "0.9rem",
                    transition: "color 0.2s ease",
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    "&:hover": {
                      color: EMERALD[400],
                    },
                    "&::before": {
                      content: '"›"',
                      color: EMERALD[600],
                      fontWeight: "bold",
                    },
                  }}
                >
                  {item.label}
                </Link>
              ))}

              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  mt: 1,
                  background: isDark
                    ? "rgba(16,185,129,0.1)"
                    : "rgba(16,185,129,0.08)",
                  border: `1px solid rgba(16,185,129,0.25)`,
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 1,
                  width: "fit-content",
                }}
              >
                <Typography
                  variant="body2"
                  fontWeight="bold"
                  sx={{
                    color: EMERALD[500],
                    fontSize: "0.75rem",
                    letterSpacing: 1,
                  }}
                >
                  18+ ADULTS ONLY
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Legal */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 2,
                color: isDark ? "#e8f5e9" : "#052e16",
              }}
            >
              Legal Information
            </Typography>
            <Typography
              variant="body2"
              paragraph
              sx={{
                color: isDark ? "rgba(167,243,208,0.65)" : "rgba(5,46,22,0.6)",
                lineHeight: 1.7,
              }}
            >
              This website contains adult-oriented material intended for
              individuals 18 years of age or older. All models appearing on this
              website were 18 years of age or older at the time of production.
            </Typography>
            <Typography
              variant="body2"
              paragraph
              sx={{
                color: isDark ? "rgba(167,243,208,0.4)" : "rgba(5,46,22,0.4)",
                fontSize: "0.8rem",
              }}
            >
              USC 2257 Record-Keeping Requirements Compliance Statement
            </Typography>
          </Grid>
        </Grid>

        <Divider
          sx={{
            my: 3,
            borderColor: isDark
              ? "rgba(16,185,129,0.1)"
              : "rgba(16,185,129,0.18)",
          }}
        />

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: isDark ? "rgba(167,243,208,0.4)" : "rgba(5,46,22,0.4)",
              fontSize: "0.8rem",
            }}
          >
            &copy; {currentYear} {siteName}. All rights reserved. Adults only.
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography
              variant="body2"
              sx={{
                color: isDark ? "rgba(167,243,208,0.4)" : "rgba(5,46,22,0.4)",
                fontSize: "0.8rem",
              }}
            >
              By accessing this site you agree that you are at least 18 years
              old
            </Typography>

            {showSecretButton && (
              <Button
                variant="outlined"
                size="small"
                startIcon={<SettingsIcon />}
                onClick={handleSecretConfig}
                sx={{
                  borderColor: EMERALD[600],
                  color: EMERALD[500],
                  fontSize: "0.75rem",
                  "&:hover": {
                    borderColor: EMERALD[500],
                    backgroundColor: "rgba(16,185,129,0.08)",
                    color: EMERALD[400],
                  },
                }}
              >
                Config
              </Button>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
