import React, { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import {
  ThemeProvider as MuiThemeProvider,
  createTheme,
} from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

type ThemeMode = "dark" | "light";

interface ThemeContextType {
  mode: ThemeMode;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  mode: "dark",
  toggleTheme: () => {},
});

interface ThemeProviderProps {
  children: ReactNode;
}

// Emerald green palette
const EMERALD = {
  50: "#ecfdf5",
  100: "#d1fae5",
  200: "#a7f3d0",
  300: "#6ee7b7",
  400: "#34d399",
  500: "#10b981",
  600: "#059669",
  700: "#047857",
  800: "#065f46",
  900: "#064e3b",
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as ThemeMode | null;
    if (savedTheme) {
      setMode(savedTheme);
    } else {
      // Default to dark
      setMode("dark");
      localStorage.setItem("theme", "dark");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", mode);
    document.body.className = mode === "dark" ? "dark-theme" : "light-theme";
  }, [mode]);

  const toggleTheme = () => {
    setMode((prevMode) => (prevMode === "dark" ? "light" : "dark"));
  };

  const theme = createTheme({
    palette: {
      mode,
      primary: {
        main: EMERALD[500],
        light: EMERALD[400],
        dark: EMERALD[700],
        contrastText: "#ffffff",
      },
      secondary: {
        main: EMERALD[700],
        light: EMERALD[500],
        dark: EMERALD[900],
        contrastText: "#ffffff",
      },
      background: {
        default: mode === "dark" ? "#000000" : "#f0faf5",
        paper: mode === "dark" ? "#000000" : "#ffffff",
      },
      text: {
        primary: mode === "dark" ? "#e8f5e9" : "#0d1f17",
        secondary: mode === "dark" ? EMERALD[400] : EMERALD[700],
      },
      divider:
        mode === "dark" ? "rgba(16,185,129,0.15)" : "rgba(16,185,129,0.2)",
      success: {
        main: EMERALD[500],
      },
      error: {
        main: "#ef4444",
      },
      info: {
        main: "#38bdf8",
      },
    },
    typography: {
      fontFamily: '"Montserrat", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontWeight: 800, letterSpacing: "0.5px" },
      h2: { fontWeight: 700, letterSpacing: "0.3px" },
      h3: { fontWeight: 600 },
      h4: { fontWeight: 600 },
      button: { fontWeight: 600, textTransform: "none" },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            background:
              mode === "dark"
                ? "#000000"
                : "linear-gradient(160deg, #f0faf5 0%, #e8f5ee 100%)",
            minHeight: "100vh",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            padding: "8px 20px",
            transition: "all 0.25s ease",
          },
          containedPrimary: {
            background: `linear-gradient(135deg, ${EMERALD[600]} 0%, ${EMERALD[500]} 100%)`,
            boxShadow: `0 4px 14px rgba(16,185,129,0.35)`,
            "&:hover": {
              background: `linear-gradient(135deg, ${EMERALD[700]} 0%, ${EMERALD[600]} 100%)`,
              boxShadow: `0 6px 20px rgba(16,185,129,0.45)`,
            },
          },
          outlinedPrimary: {
            borderColor: EMERALD[500],
            color: EMERALD[500],
            "&:hover": {
              borderColor: EMERALD[400],
              color: EMERALD[400],
              backgroundColor: "rgba(16,185,129,0.08)",
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 14,
            backgroundColor:
              mode === "dark"
                ? "rgba(255,255,255,0.04)"
                : "rgba(255,255,255,0.85)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border:
              mode === "dark"
                ? `1px solid rgba(16,185,129,0.18)`
                : `1px solid rgba(16,185,129,0.25)`,
            boxShadow:
              mode === "dark"
                ? "0 8px 32px rgba(0,0,0,0.6), 0 1px 0 rgba(16,185,129,0.1) inset"
                : "0 8px 24px rgba(0,0,0,0.08)",
            transition:
              "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
            "&:hover": {
              transform: "translateY(-6px) scale(1.01)",
              borderColor: EMERALD[500],
              boxShadow:
                mode === "dark"
                  ? `0 16px 48px rgba(0,0,0,0.7), 0 0 0 1px ${EMERALD[700]}`
                  : `0 16px 40px rgba(16,185,129,0.2)`,
            },
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor:
              mode === "dark" ? "rgba(0,0,0,0.92)" : "rgba(255,255,255,0.92)",
            color: mode === "dark" ? "#e8f5e9" : "#0d1f17",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            boxShadow:
              mode === "dark"
                ? `0 2px 24px rgba(0,0,0,0.5), 0 1px 0 rgba(16,185,129,0.15)`
                : "0 2px 12px rgba(0,0,0,0.06)",
            borderBottom:
              mode === "dark"
                ? `1px solid rgba(16,185,129,0.12)`
                : `1px solid rgba(16,185,129,0.15)`,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 8,
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            "&:hover": {
              backgroundColor: "rgba(16,185,129,0.12)",
            },
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor:
                  mode === "dark"
                    ? "rgba(16,185,129,0.25)"
                    : "rgba(16,185,129,0.3)",
              },
              "&:hover fieldset": {
                borderColor: EMERALD[500],
              },
              "&.Mui-focused fieldset": {
                borderColor: EMERALD[500],
              },
            },
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: {
            borderColor:
              mode === "dark"
                ? "rgba(16,185,129,0.12)"
                : "rgba(16,185,129,0.18)",
          },
        },
      },
      MuiPagination: {
        styleOverrides: {
          root: {},
        },
      },
      MuiPaginationItem: {
        styleOverrides: {
          root: {
            color: mode === "dark" ? EMERALD[400] : EMERALD[700],
            "&.Mui-selected": {
              backgroundColor: EMERALD[600],
              color: "#fff",
              "&:hover": {
                backgroundColor: EMERALD[700],
              },
            },
          },
        },
      },
    },
  });

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};
