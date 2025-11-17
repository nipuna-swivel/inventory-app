// "use client";

// import { useState } from "react";
// import {
//   Box,
//   AppBar,
//   Toolbar,
//   Typography,
//   IconButton,
//   Drawer,
//   List,
//   ListItem,
//   ListItemText,
//   ListItemButton,
//   Divider,
//   useTheme,
// } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import Brightness4Icon from "@mui/icons-material/Brightness4";
// import Brightness7Icon from "@mui/icons-material/Brightness7";
// import { useThemeContext } from "@/components/ThemeRegistry";
// import Products from "../../app/dashboard/products/page";
// import Orders from "../../app/dashboard/orders/page";

// export default function Dashboard() {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const { toggleMode, mode } = useThemeContext();
//   const theme = useTheme();

//   const [selectedPage, setSelectedPage] = useState<"products" | "orders">(
//     "products"
//   );

//   const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
//   const drawerWidth = 240;

//   const pages: Record<"products" | "orders", React.ReactNode> = {
//     products: <Products />,
//     orders: <Orders />,
//   };

//   const drawer = (
//     <div>
//       <Toolbar />
//       <Divider />
//       <List>
//         {[
//           { text: "Products", value: "products" },
//           { text: "Orders", value: "orders" },
//         ].map((item) => (
//           <ListItem key={item.text} disablePadding>
//             <ListItemButton
//               onClick={() => {
//                 setSelectedPage(item.value);
//                 setMobileOpen(false);
//               }}
//             >
//               <ListItemText primary={item.text} />
//             </ListItemButton>
//           </ListItem>
//         ))}
//       </List>
//     </div>
//   );

//   return (
//     <Box sx={{ display: "flex" }}>
//       <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1 }}>
//         <Toolbar sx={{ justifyContent: "space-between" }}>
//           <Box display="flex" alignItems="center">
//             <IconButton
//               color="inherit"
//               edge="start"
//               onClick={handleDrawerToggle}
//               sx={{ mr: 2, display: { sm: "none" } }}
//             >
//               <MenuIcon />
//             </IconButton>
//             <Typography variant="h6" noWrap>
//               Inventory Dashboard
//             </Typography>
//           </Box>

//           <IconButton color="inherit" onClick={toggleMode}>
//             {mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}
//           </IconButton>
//         </Toolbar>
//       </AppBar>

//       <Box
//         component="nav"
//         sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
//       >
//         <Drawer
//           variant="temporary"
//           open={mobileOpen}
//           onClose={handleDrawerToggle}
//           ModalProps={{ keepMounted: true }}
//           sx={{
//             display: { xs: "block", sm: "none" },
//             "& .MuiDrawer-paper": {
//               boxSizing: "border-box",
//               width: drawerWidth,
//             },
//           }}
//         >
//           {drawer}
//         </Drawer>

//         <Drawer
//           variant="permanent"
//           sx={{
//             display: { xs: "none", sm: "block" },
//             "& .MuiDrawer-paper": {
//               boxSizing: "border-box",
//               width: drawerWidth,
//             },
//           }}
//           open
//         >
//           {drawer}
//         </Drawer>
//       </Box>

//       <Box
//         component="main"
//         sx={{
//           flexGrow: 1,
//           p: 3,
//           width: { sm: `calc(100% - ${drawerWidth}px)` },
//           mt: 8,
//         }}
//       >
//         {pages[selectedPage]}
//       </Box>
//     </Box>
//   );
// }
