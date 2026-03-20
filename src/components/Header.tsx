import { useContext, useState } from "react";
import type { FC } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { useAuth } from "../services/Auth";
import { useSiteConfig } from "../context/SiteConfigContext";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";

import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

const EMERALD_500 = "#10b981";
const EMERALD_400 = "#34d399";

const Header: FC = () => {
  const { mode, toggleTheme } = useContext(ThemeContext);
  const { user, logout, isAuthenticated } = useAuth();
  const { siteName } = useSiteConfig();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [searchQuery, setSearchQuery] = useState("");

  const isDark = mode === "dark";

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Error during logout:", error);
      localStorage.removeItem("sessionToken");
      window.location.reload();
    }
  };

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/videos?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const showAdminControls = isAuthenticated && user;

  return (
    <AppBar
      position="sticky"
      sx={{
        background: isDark
          ? "rgba(0,0,0,0.97)"
          : "linear-gradient(180deg, rgba(240,253,245,0.97) 0%, rgba(255,255,255,0.95) 100%)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        color: isDark ? "#e8f5e9" : "#052e16",
        boxShadow: isDark
          ? "0 2px 24px rgba(0,0,0,0.8), 0 1px 0 rgba(16,185,129,0.15)"
          : "0 2px 12px rgba(0,0,0,0.06)",
        borderBottom: isDark
          ? "1px solid rgba(16,185,129,0.15)"
          : "1px solid rgba(16,185,129,0.18)",
      }}
    >
      <Toolbar sx={{ minHeight: { xs: "56px", sm: "64px" } }}>
        {/* Site Logo/Name */}
        <Box
          component={RouterLink}
          to="/"
          sx={{
            flexGrow: 1,
            textDecoration: "none",
            color: "inherit",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                letterSpacing: "0.5px",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: { xs: "0.9rem", sm: "1.1rem" },
                background: isDark
                  ? `linear-gradient(90deg, ${EMERALD_400} 0%, #a7f3d0 100%)`
                  : `linear-gradient(90deg, #047857 0%, ${EMERALD_500} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {siteName.split(" ")[0]}
              <Box
                component="span"
                sx={{
                  WebkitTextFillColor: isDark
                    ? "rgba(232,245,233,0.85)"
                    : "rgba(5,46,22,0.75)",
                  fontWeight: 400,
                  ml: 0.5,
                }}
              >
                {siteName.split(" ").slice(1).join(" ")}
              </Box>
            </Typography>
          </Box>
        </Box>

        {/* Search Bar */}
        {!isMobile && (
          <Box
            component="form"
            onSubmit={handleSearch}
            sx={{
              display: "flex",
              alignItems: "center",
              mx: 1,
              minWidth: "200px",
              maxWidth: "250px",
            }}
          >
            <TextField
              placeholder="Search..."
              size="small"
              value={searchQuery}
              onChange={handleSearchChange}
              sx={{
                flexGrow: 1,
                "& .MuiOutlinedInput-root": {
                  backgroundColor: isDark
                    ? "rgba(16,185,129,0.06)"
                    : "rgba(255,255,255,0.9)",
                  color: isDark ? "#e8f5e9" : "#052e16",
                  height: "36px",
                  fontSize: "0.85rem",
                  borderRadius: "8px",
                  "& fieldset": {
                    borderColor: isDark
                      ? "rgba(16,185,129,0.2)"
                      : "rgba(16,185,129,0.3)",
                    borderWidth: "1px",
                  },
                  "&:hover fieldset": {
                    borderColor: EMERALD_500,
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: EMERALD_500,
                    borderWidth: "1.5px",
                  },
                },
                "& .MuiInputBase-input": {
                  padding: "8px 12px",
                  "&::placeholder": {
                    color: isDark
                      ? "rgba(167,243,208,0.5)"
                      : "rgba(4,120,87,0.5)",
                    opacity: 1,
                    fontSize: "0.85rem",
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ ml: 1 }}>
                    <SearchIcon
                      sx={{
                        color: isDark
                          ? "rgba(52,211,153,0.6)"
                          : "rgba(4,120,87,0.6)",
                        fontSize: "18px",
                      }}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        )}

        {/* Navigation */}
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Button
            color="inherit"
            component={RouterLink}
            to="/"
            sx={{
              mr: 1,
              color: isDark ? "#a7f3d0" : "#047857",
              fontWeight: 600,
              borderRadius: "8px",
              "&:hover": {
                bgcolor: "rgba(16,185,129,0.1)",
                color: isDark ? EMERALD_400 : EMERALD_500,
              },
            }}
          >
            Home
          </Button>

          <Button
            color="inherit"
            component={RouterLink}
            to="/videos"
            sx={{
              mr: 1,
              color: isDark ? "#a7f3d0" : "#047857",
              fontWeight: 600,
              borderRadius: "8px",
              "&:hover": {
                bgcolor: "rgba(16,185,129,0.1)",
                color: isDark ? EMERALD_400 : EMERALD_500,
              },
            }}
          >
            Videos
          </Button>

          {/* Mobile Search Icon */}
          {isMobile && (
            <IconButton
              color="inherit"
              onClick={() => navigate("/videos")}
              sx={{
                mr: 1,
                color: isDark ? "#a7f3d0" : "#047857",
                "&:hover": { bgcolor: "rgba(16,185,129,0.1)" },
              }}
              aria-label="search"
            >
              <SearchIcon />
            </IconButton>
          )}

          {/* Admin controls */}
          {showAdminControls && (
            <>
              <Button
                color="inherit"
                component={RouterLink}
                to="/admin"
                startIcon={<PersonIcon />}
                sx={{
                  mr: 1,
                  color: isDark ? "#a7f3d0" : "#047857",
                  fontWeight: 600,
                  borderRadius: "8px",
                  "&:hover": {
                    bgcolor: "rgba(16,185,129,0.1)",
                    color: isDark ? EMERALD_400 : EMERALD_500,
                  },
                }}
              >
                Admin
              </Button>

              <IconButton
                color="inherit"
                onClick={handleLogout}
                sx={{
                  color: isDark ? "#a7f3d0" : "#047857",
                  "&:hover": { bgcolor: "rgba(16,185,129,0.1)" },
                }}
                aria-label="logout"
              >
                <LogoutIcon />
              </IconButton>
            </>
          )}

          {/* Theme toggle */}
          <IconButton
            color="inherit"
            onClick={toggleTheme}
            sx={{
              ml: 1,
              color: EMERALD_500,
              border: `1px solid rgba(16,185,129,0.25)`,
              borderRadius: "8px",
              width: 36,
              height: 36,
              "&:hover": {
                bgcolor: "rgba(16,185,129,0.12)",
                borderColor: EMERALD_400,
                color: EMERALD_400,
              },
            }}
            aria-label="toggle theme"
          >
            {isDark ? (
              <Brightness7Icon sx={{ fontSize: "18px" }} />
            ) : (
              <Brightness4Icon sx={{ fontSize: "18px" }} />
            )}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
