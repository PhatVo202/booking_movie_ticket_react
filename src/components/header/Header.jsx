import { useContext, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import MenuItem from "@mui/material/MenuItem";
import AdbIcon from "@mui/icons-material/Adb";
import imgLogo from "../../assets/main-logo.png";
import { SwipeableDrawer } from "@mui/material";
import { deepOrange } from "@mui/material/colors";
import { NavLink } from "react-router";
import { FaUserCircle } from "react-icons/fa";

import styles from "./header.style.module.scss";
import { AppContext } from "../../contexts/app.context";

import { removeAccessTokenLocalStorages } from "../../utils/auth";
import { IoIosLogOut } from "react-icons/io";

const pages = ["Products", "Pricing", "Blog"];

export default function Header() {
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [stateDrawer, setStateDrawer] = useState({ left: false });

  const { isAuthenticated, setIsAuthenticated } = useContext(AppContext);

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setStateDrawer((prev) => ({ ...prev, [anchor]: open }));
  };

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <>
      <AppBar className="shadow" position="static">
        <Container
          maxWidth="xl"
          sx={{ backgroundColor: "rgba(255,255,255,.95)" }}
        >
          <Toolbar disableGutters>
            <img src={imgLogo} alt="" width={200} height={61} />

            <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "left",
                }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{ display: { xs: "block", md: "none" } }}
              >
                {pages.map((page) => (
                  <MenuItem key={page} onClick={handleCloseNavMenu}>
                    <Typography sx={{ textAlign: "center" }}>{page}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
            <AdbIcon sx={{ display: { xs: "flex", md: "none" }, mr: 1 }} />
            <Typography
              variant="h5"
              noWrap
              component="a"
              href="#app-bar-with-responsive-menu"
              sx={{
                mr: 2,
                display: { xs: "flex", md: "none" },
                flexGrow: 1,
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "inherit",
                textDecoration: "none",
              }}
            ></Typography>
            <Box
              sx={{
                flexGrow: 1,
                justifyContent: "center",
                display: { xs: "none", md: "flex" },
              }}
            >
              <NavLink className={styles.nav_link}>Lịch chiếu</NavLink>
              <NavLink className={styles.nav_link}>Cụm rạp</NavLink>
              <NavLink className={styles.nav_link}>Tin tức</NavLink>
              <NavLink className={styles.nav_link}>Ứng dụng</NavLink>
            </Box>
            <Box sx={{ flexGrow: 0 }}>
              <MenuIcon
                onClick={toggleDrawer("left", true)}
                sx={{ display: { xs: "flex", md: "none" } }}
                style={{ color: "#fb4226" }}
              />
              {/* <Tooltip title="Open settings">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
                </IconButton>
              </Tooltip>
              <Menu
                sx={{ mt: "45px" }}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                {settings.map((setting) => (
                  <MenuItem key={setting} onClick={handleCloseUserMenu}>
                    <Typography sx={{ textAlign: "center" }}>
                      {setting}
                    </Typography>
                  </MenuItem>
                ))}
              </Menu> */}
            </Box>
            <div>
              {isAuthenticated && isAuthenticated ? (
                <div className="d-flex align-items-center">
                  <Avatar size={10} style={{ backgroundColor: "#f56a00" }}>
                    K
                  </Avatar>{" "}
                  <span
                    onClick={() => {
                      removeAccessTokenLocalStorages();
                      setIsAuthenticated(false);
                    }}
                    className="text-dark fs-6"
                  >
                    <IoIosLogOut size={25} />
                    Đăng xuất
                  </span>
                </div>
              ) : (
                <>
                  <NavLink to="/login" className={styles.nav_link_user}>
                    <FaUserCircle size={25} />
                    <span>Đăng nhập</span>
                  </NavLink>
                  <span
                    style={{
                      color: "#9e9e9e",
                      height: "20px",
                      display: "inline-block",
                      margin: "0 10px",
                    }}
                  >
                    {" "}
                    |{" "}
                  </span>
                  <NavLink className={styles.nav_link_user} to="/register">
                    <FaUserCircle size={25} />
                    <span> Đăng ký</span>
                  </NavLink>
                </>
              )}
            </div>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Swipeable Drawer Example */}
      <SwipeableDrawer
        aria-setsize={"Swipeable Drawer"}
        anchor={"left"}
        open={stateDrawer.left}
        onClose={toggleDrawer("left", false)}
        onOpen={toggleDrawer("left", true)}
      >
        <div className="mt-5 text-left px-5">
          <Avatar sx={{ bgcolor: deepOrange[500] }}>N</Avatar>
          <ul className="list-group list-unstyled">
            <li>
              <a href="" className=" ">
                Lịch chiếu
              </a>
            </li>
            <li>
              <a href="" className="">
                Cụm rạp
              </a>
            </li>
            <li>
              <a href="" className="">
                Tin tức
              </a>
            </li>
            <li>
              <a href="" className="">
                Ứng dụng
              </a>
            </li>
          </ul>
        </div>
      </SwipeableDrawer>
    </>
  );
}
