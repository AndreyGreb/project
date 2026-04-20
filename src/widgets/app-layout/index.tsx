import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import { AppBar, Box, Button, Container, IconButton, Toolbar, Tooltip, Typography, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { Link as RouterLink, Outlet } from "react-router-dom";

export function AppLayout() {
  const theme = useTheme();
  const isSmUp = useMediaQuery(theme.breakpoints.up("sm"));

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "grey.50",
        pb: { xs: "calc(16px + env(safe-area-inset-bottom, 0px))", sm: 2 },
      }}
    >
      <AppBar position="sticky" color="primary" elevation={0}>
        <Toolbar
          variant={isSmUp ? "regular" : "dense"}
          sx={{
            gap: { xs: 1, sm: 2 },
            flexWrap: "nowrap",
            px: { xs: 1, sm: 2 },
            minHeight: { xs: 48, sm: 56 },
          }}
        >
          <MenuBookIcon sx={{ opacity: 0.95, flexShrink: 0 }} />
          <Typography
            variant={isSmUp ? "h6" : "subtitle1"}
            component="div"
            sx={{
              flexGrow: 1,
              fontWeight: 600,
              minWidth: 0,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {isSmUp ? "Панель управления учениками" : "Ученики"}
          </Typography>
          
          {isSmUp && (
            <>
              <Button color="inherit" component={RouterLink} to="/">
                Список
              </Button>
              <Button
                color="inherit"
                variant="outlined"
                component={RouterLink}
                to="/students/new"
                sx={{ borderColor: "rgba(255,255,255,0.5)", flexShrink: 0 }}
              >
                Создать ученика
              </Button>
            </>
          )} 

          {!isSmUp && (
            <Box sx={{ display: "flex", flexShrink: 0, gap: 0.5 }}>
              <Tooltip title="Список учеников">
                <IconButton color="inherit" component={RouterLink} to="/" aria-label="Список учеников" size="small">
                  <HomeOutlinedIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Создать ученика">
                <IconButton
                  color="inherit"
                  component={RouterLink}
                  to="/students/new"
                  aria-label="Создать ученика"
                  size="small"
                  sx={{ border: "1px solid rgba(255,255,255,0.45)" }}
                >
                  <PersonAddAltOutlinedIcon />
                </IconButton>
              </Tooltip>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 3 }, px: { xs: 2, sm: 3 } }}>
        <Outlet />
      </Container>
    </Box>
  );
}
