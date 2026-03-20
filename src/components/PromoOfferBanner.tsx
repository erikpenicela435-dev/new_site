import { useEffect, useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import CheckIcon from "@mui/icons-material/CheckCircleOutline";
import TelegramIcon from "@mui/icons-material/Telegram";
import { useSiteConfig } from "../context/SiteConfigContext";
import { StripeService } from "../services/StripeService";

const EMERALD = {
  400: "#34d399",
  500: "#10b981",
  600: "#059669",
  700: "#047857",
};

interface PromoOfferBannerProps {
  telegramLink?: string; // full URL override
  telegramUsername?: string; // e.g., mychannel or myuser
  prefilledMessage?: string; // custom interest message
}

const getRandomInt = (min: number, max: number) => {
  const lower = Math.ceil(min);
  const upper = Math.floor(max);
  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
};

const PromoOfferBanner = ({
  telegramLink,
  telegramUsername,
  prefilledMessage,
}: PromoOfferBannerProps) => {
  const [isStripeLoading, setIsStripeLoading] = useState(false);
  const { stripePublishableKey } = useSiteConfig();

  const interestMessage =
    prefilledMessage ||
    "Hi! I'm interested in the $100 offer including all content. Could you guide me on how to pay?";
  const computedTelegramHref = (() => {
    try {
      if (telegramLink) return telegramLink;
      if (telegramUsername) {
        // Open chat with username and try to pass text
        return `https://t.me/${telegramUsername}?text=${encodeURIComponent(interestMessage)}`;
      }
      // Fallback: share with prefilled text (user selects chat)
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      return `https://t.me/share/url?url=${encodeURIComponent(origin)}&text=${encodeURIComponent(interestMessage)}`;
    } catch {
      return "https://t.me/";
    }
  })();

  // Handle Stripe payment for $135 offer
  const handleStripePayment = async () => {
    if (!stripePublishableKey) {
      alert("Stripe configuration is missing. Please contact support.");
      return;
    }

    try {
      setIsStripeLoading(true);

      // Initialize Stripe
      await StripeService.initStripe(stripePublishableKey);

      // Generate a random product name for privacy
      const productNames = [
        "Premium Content Package",
        "Digital Media Collection",
        "Exclusive Content Bundle",
        "Premium Access Package",
      ];
      const randomProductName =
        productNames[Math.floor(Math.random() * productNames.length)];

      // Build success and cancel URLs
      const successUrl = `${window.location.origin}/payment-success?session_id={CHECKOUT_SESSION_ID}&payment_method=stripe&offer_type=all_content&price=85`;
      const cancelUrl = `${window.location.origin}/?payment_canceled=true`;

      // Create checkout session
      const sessionId = await StripeService.createCheckoutSession(
        100, // $100 price
        "usd",
        randomProductName,
        successUrl,
        cancelUrl,
      );

      // Redirect to checkout
      await StripeService.redirectToCheckout(sessionId);
    } catch (error) {
      console.error("Error processing Stripe payment:", error);
      alert("Failed to initialize payment. Please try again.");
    } finally {
      setIsStripeLoading(false);
    }
  };

  return (
    <Box sx={{ width: "100%", mb: 2, position: "relative" }}>
      {/* Animação CSS para seta pulsante */}
      <style>
        {`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          @keyframes fadeInOut {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 1; }
          }
        `}
      </style>

      <Box
        sx={{
          position: "relative",
          maxWidth: 1200,
          mx: "auto",
          borderRadius: { xs: 0, sm: 2 },
          p: { xs: 2, sm: 2.5 },
          background: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(0,0,0,0.97)"
              : "linear-gradient(135deg, rgba(240,253,244,0.96) 0%, rgba(255,255,255,0.98) 100%)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: (theme) =>
            theme.palette.mode === "dark"
              ? "1px solid rgba(16,185,129,0.2)"
              : "1px solid rgba(16,185,129,0.25)",
          boxShadow: (theme) =>
            theme.palette.mode === "dark"
              ? "0 8px 32px rgba(0,0,0,0.4), 0 1px 0 rgba(16,185,129,0.1) inset"
              : "0 4px 16px rgba(0,0,0,0.06)",
        }}
      >
        <Grid container spacing={2} alignItems="center">
          {/* Conteúdo Principal - Mais compacto */}
          <Grid item xs={12} md={8}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                flexWrap: "wrap",
              }}
            >
              <Box sx={{ flex: 1, minWidth: 200 }}>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    mb: 0.5,
                    fontSize: { xs: "1.25rem", sm: "1.5rem" },
                    background: (theme) =>
                      theme.palette.mode === "dark"
                        ? `linear-gradient(90deg, ${EMERALD[400]} 0%, #a7f3d0 100%)`
                        : `linear-gradient(90deg, ${EMERALD[700]} 0%, ${EMERALD[500]} 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  🎉 Special Offer - All Content $100
                </Typography>

                <Typography
                  sx={{
                    fontSize: "0.85rem",
                    color: (theme) => theme.palette.text.secondary,
                    mb: 1.5,
                  }}
                >
                  Complete collection • Instant delivery • Secure payment
                </Typography>

                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                  <Button
                    href={computedTelegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    startIcon={<TelegramIcon />}
                    variant="outlined"
                    size="small"
                    sx={{
                      fontWeight: 600,
                      px: 2,
                      py: 0.75,
                      borderRadius: 1.5,
                      fontSize: "0.85rem",
                      borderColor: "rgba(16,185,129,0.5)",
                      color: EMERALD[400],
                      "&:hover": {
                        borderColor: EMERALD[500],
                        backgroundColor: "rgba(16,185,129,0.08)",
                        color: EMERALD[500],
                      },
                    }}
                  >
                    Telegram
                  </Button>
                  {stripePublishableKey &&
                    stripePublishableKey.trim() !== "" && (
                      <Button
                        variant="contained"
                        onClick={handleStripePayment}
                        disabled={isStripeLoading}
                        size="small"
                        sx={{
                          fontWeight: 700,
                          px: 2.5,
                          py: 0.75,
                          borderRadius: 1.5,
                          fontSize: "0.85rem",
                          background: `linear-gradient(135deg, ${EMERALD[600]} 0%, ${EMERALD[500]} 100%)`,
                          boxShadow: "0 4px 14px rgba(16,185,129,0.35)",
                          color: "white",
                          "&:hover": {
                            background: `linear-gradient(135deg, ${EMERALD[700]} 0%, ${EMERALD[600]} 100%)`,
                            boxShadow: "0 6px 20px rgba(16,185,129,0.45)",
                          },
                          "&:disabled": {
                            background: "rgba(255,255,255,0.08)",
                            color: "rgba(255,255,255,0.3)",
                          },
                        }}
                      >
                        {isStripeLoading ? "Processing..." : "Pay $100 Now"}
                      </Button>
                    )}
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Benefits - Mais compacto */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                border: (theme) =>
                  theme.palette.mode === "dark"
                    ? "1px solid rgba(16,185,129,0.2)"
                    : "1px solid rgba(16,185,129,0.25)",
                borderRadius: 1.5,
                p: 1.5,
                background: (theme) =>
                  theme.palette.mode === "dark"
                    ? "rgba(16,185,129,0.05)"
                    : "rgba(16,185,129,0.04)",
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
                {["Full access", "Auto delivery", "One-time payment"].map(
                  (item) => (
                    <Box
                      key={item}
                      sx={{ display: "flex", alignItems: "center", gap: 1 }}
                    >
                      <CheckIcon
                        sx={{ fontSize: "1rem", color: EMERALD[500] }}
                      />
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 500,
                          color: (theme) =>
                            theme.palette.mode === "dark"
                              ? "#a7f3d0"
                              : "#047857",
                        }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  ),
                )}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Seta animada indicando mais conteúdo abaixo */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 1,
          mb: -1,
        }}
      >
        <Box
          sx={{
            animation: "bounce 2s ease-in-out infinite",
            color: EMERALD[500],
            fontSize: "2rem",
            opacity: 0.6,
            cursor: "pointer",
            "&:hover": {
              opacity: 1,
              color: EMERALD[400],
            },
          }}
          onClick={() => {
            window.scrollTo({
              top: window.scrollY + 300,
              behavior: "smooth",
            });
          }}
        >
          ↓
        </Box>
      </Box>
    </Box>
  );
};

export default PromoOfferBanner;
