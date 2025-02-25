import React from 'react';
import { AppBar, Toolbar, Container, Box } from '@mui/material';
import Nav from '../Nav/Nav';

function Header() {
  return (
    <AppBar 
      position="sticky" 
      sx={{ 
        background: "linear-gradient(90deg, #121212, #3a3a3a)", 
        padding: '10px 0',
        boxShadow: "none",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {/* Neighkid Logo - Align to the left */}
          <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}> 
            <img 
              src="images/Neighkid_transparent.png" 
              alt="Neighkid Logo"
              style={{ height: '120px', marginRight: '10px' }}
            />
          </Box>

          {/* Navigation Bar - Keep aligned to the right */}
          <Box sx={{ display: "flex", gap: 3 }}>
            <Nav />
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;
