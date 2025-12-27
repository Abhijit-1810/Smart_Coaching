import { Drawer, List, ListItemButton, ListItemText, AppBar, Toolbar, Typography, Box } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

const drawerWidth = 220;

export default function Layout({ children, role }) {
  const navigate = useNavigate();

  const links = {
    admin: [
      { text:"Dashboard", path:"/admin" },
      { text:"Coaches", path:"/admin/coaches" },
      { text:"Athletes", path:"/admin/athletes" },
      { text:"Add User", path:"/admin/add-user" },
    ],
    coach: [
      { text:"Dashboard", path:"/coach" },
      { text:"Create Plan", path:"/coach/create-plan" },
      { text:"Plans List", path:"/coach/plans" },
    ],
    athlete: [
      { text:"Dashboard", path:"/athlete" },
      { text:"My Plans", path:"/athlete/plans" },
      { text:"Workout Log", path:"/athlete/workout-log" },
      { text:"History", path:"/athlete/history" },
      { text:"Progress", path:"/athlete/progress" },
    ],
  }[role];

  const logout = ()=>{
    localStorage.clear();
    navigate("/login");
  }

  return (
    <Box sx={{ display:"flex" }}>

      {/* Top Navbar */}
      <AppBar position="fixed" sx={{ zIndex:1201 }}>
        <Toolbar sx={{ display:"flex", justifyContent:"space-between" }}>
          <Typography variant="h6">Smart Coaching & Training Planner</Typography>
          <button onClick={logout} style={{ background:"white", padding:"5px 10px", borderRadius:"5px" }}>
            Logout
          </button>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer variant="permanent" sx={{
        width: drawerWidth,
        [`& .MuiDrawer-paper`]: { width:drawerWidth, boxSizing:"border-box" }
      }}>
        <Toolbar />
        <List>
          {links.map((item,i)=>(
            <ListItemButton key={i} component={Link} to={item.path}>
              <ListItemText primary={item.text}/>
            </ListItemButton>
          ))}

        </List>
      </Drawer>

      {/* Page content */}
      <Box component="main" sx={{ flexGrow:1, p:4, ml:`${drawerWidth}px`, mt:"80px" }}>
        {children}
      </Box>
    </Box>
  );
}
