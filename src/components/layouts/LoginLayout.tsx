import { Box, Paper } from '@mui/material';
import type { ReactNode } from 'react';

type LoginLayoutProps = {
  children: ReactNode;
};

const LoginLayout = ({ children }: LoginLayoutProps) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
      }}
    >
      <Paper
        elevation={3}
        sx={{
          width: 400,
          padding: 4,
        }}
      >
        {children}
      </Paper>
    </Box>
  );
};

export default LoginLayout;