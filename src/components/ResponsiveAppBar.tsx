import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import { Typography, Link, IconButton, Drawer } from "@mui/material";
import theme from "../styles/theme";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

function ResponsiveAppBar() {
	const [drawerOpen, setDrawerOpen] = React.useState(false);

	const toggleDrawer = (open: boolean) => (event: any) => {
		if (
			event.type === "keydown" &&
			(event.key === "Tab" || event.key === "Shift")
		) {
			return;
		}
		setDrawerOpen(open);
	};

	const menuItems = (
		<Box
			sx={{
				width: "100%",
				height: "100%",
				bgcolor: theme.palette.background.default,
			}}
			role="presentation"
			onClick={toggleDrawer(false)}
			onKeyDown={toggleDrawer(false)}>
			<Box
				sx={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					p: 2,
					backgroundColor: "#13161D",
				}}>
				<Box
					component="img"
					src="./inoveLogo.png"
					alt="Inove Logo"
					className="inova-logo"
				/>
				<IconButton onClick={toggleDrawer(false)}>
					<CloseIcon sx={{ color: "white" }} />
				</IconButton>
			</Box>
			<Box sx={{ display: "flex", flexDirection: "column", p: 2 }}>
				<a href="#about" style={{ textDecoration: "none", color: "inherit" }}>
					<Typography className="textMenu" fontWeight={700} sx={{ p: 1 }}>
						Quem somos
					</Typography>
				</a>
				<a
					href="#solutions"
					style={{ textDecoration: "none", color: "inherit" }}>
					<Typography className="textMenu" fontWeight={700} sx={{ p: 1 }}>
						Nossas soluções
					</Typography>
				</a>
				<a
					href="#simulation"
					style={{ textDecoration: "none", color: "inherit" }}>
					<Typography className="textMenu" fontWeight={700} sx={{ p: 1 }}>
						Perguntas frequentes
					</Typography>
				</a>
				{/*<a
					href="#simulation"
					style={{ textDecoration: "none", color: "inherit" }}>
					<Typography className="textMenu" fontWeight={700} sx={{ p: 1 }}>
						Cartas contempladas
					</Typography>
				</a>*/}
				<Box sx={{ display: "flex", alignItems: "center", p: 1 }}>
					<Link
						href="https://wa.me/message/SIJZT4ALUAY2E1?fbclid=PAZXh0bgNhZW0CMTEAAaadbHrVbF5K4Op3PCKO1zpDtC8phhCQ5w_OSgL7jkMpkwuI_TCW_sKokqg_aem_KTGOE-bQPTH-9q_3Cbkr8g"
						target="_blank"
						color="inherit"
						sx={{ display: "flex", alignItems: "center", mr: 2 }}>
						<WhatsAppIcon cursor="pointer" />
					</Link>
					<Link
						href="https://www.instagram.com/hsconsorcios.i9/"
						target="_blank"
						color="inherit"
						sx={{ display: "flex", alignItems: "center" }}>
						<InstagramIcon cursor="pointer" />
					</Link>
				</Box>
			</Box>
		</Box>
	);

	return (
		<AppBar
			position="static"
			sx={{
				color: theme.palette.secondary.main,
				justifyContent: "center",
				height: "5rem",
			}}>
			<Container maxWidth="lg">
				<Toolbar
					sx={{
						fontFamily: theme.typography.fontFamily,
						justifyContent: "space-between",
					}}>
					<Box
						component="img"
						src="./inoveLogo.png"
						alt="Inove Logo"
						className="inova-logo"
					/>
					<Box
						sx={{
							flexGrow: 1,
							display: { xs: "none", md: "flex" },
							gap: "20px",
							pl: "75px",
						}}>
						<a
							href="#about"
							style={{ textDecoration: "none", color: "inherit" }}>
							<Typography className="textMenu" fontWeight={700}>
								Quem somos
							</Typography>
						</a>
						<a
							href="#solutions"
							style={{ textDecoration: "none", color: "inherit" }}>
							<Typography className="textMenu" fontWeight={700}>
								Nossas soluções
							</Typography>
						</a>
					</Box>

					<Box sx={{ flexGrow: 0, display: { xs: "none", md: "flex" } }}>
						<Link
							href="https://wa.me/message/SIJZT4ALUAY2E1?fbclid=PAZXh0bgNhZW0CMTEAAaadbHrVbF5K4Op3PCKO1zpDtC8phhCQ5w_OSgL7jkMpkwuI_TCW_sKokqg_aem_KTGOE-bQPTH-9q_3Cbkr8g"
							target="_blank"
							color="inherit">
							<WhatsAppIcon cursor="pointer" />
						</Link>
						<Link
							href="https://www.instagram.com/hsconsorcios.i9/"
							target="_blank"
							color="inherit">
							<InstagramIcon cursor="pointer" />
						</Link>
					</Box>

					{/* Menu Hamburguer */}
					<Box sx={{ display: { xs: "flex", md: "none" } }}>
						<IconButton onClick={toggleDrawer(true)} color="inherit">
							<MenuIcon />
						</IconButton>
					</Box>
				</Toolbar>
			</Container>

			<Drawer
				anchor="right"
				open={drawerOpen}
				onClose={toggleDrawer(false)}
				sx={{
					"& .MuiDrawer-paper": {
						width: "100%",
						height: "100%",
						maxWidth: "350px",
						backgroundColor: theme.palette.background.default,
					},
				}}>
				{menuItems}
			</Drawer>
		</AppBar>
	);
}

export default ResponsiveAppBar;
