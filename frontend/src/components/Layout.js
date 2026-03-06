import React from 'react';
import { Box, Drawer, AppBar, Toolbar, Typography, List, ListItem, ListItemIcon, ListItemText, Divider } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ChatIcon from '@mui/icons-material/Chat';
import TicketIcon from '@mui/icons-material/Assignment';
import KnowledgeIcon from '@mui/icons-material/SchoolOutlined';
import PhoneIcon from '@mui/icons-material/Phone';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAppStore } from '../store/appStore';

const DRAWER_WIDTH = 240;

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const { sidebarOpen, logout, currentPage, setCurrentPage } = useAppStore();

  const menuItems = [
    { label: 'Dashboard', icon: <DashboardIcon />, path: '/', id: 'dashboard' },
    { label: 'ChatBot', icon: <ChatIcon />, path: '/chatbot', id: 'chatbot' },
    { label: 'Tickets', icon: <TicketIcon />, path: '/tickets', id: 'tickets' },
    { label: 'Knowledge Base', icon: <KnowledgeIcon />, path: '/knowledge-base', id: 'knowledge-base' },
    { label: 'Call Summary', icon: <PhoneIcon />, path: '/call-summary', id: 'call-summary' },
  ];

  const handleNavigate = (path, id) => {
    setCurrentPage(id);
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            AI Customer Support Automation
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: sidebarOpen ? DRAWER_WIDTH : 0,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            marginTop: '64px',
          },
        }}
      >
        <List>
          {menuItems.map((item) => (
            <ListItem
              button
              key={item.id}
              onClick={() => handleNavigate(item.path, item.id)}
              selected={currentPage === item.id}
              sx={{
                backgroundColor: currentPage === item.id ? 'rgba(0, 0, 0, 0.04)' : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.04)',
                },
              }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </List>

        <Divider />

        <List>
          <ListItem button onClick={handleLogout}>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          paddingTop: '80px',
          paddingLeft: sidebarOpen ? '20px' : '20px',
          paddingRight: '20px',
          backgroundColor: '#f5f5f5',
          minHeight: '100vh',
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
