// ログイン画面
import { Box, Button, TextField } from '@mui/material';
import { useLogin } from '../features/auth/hooks/useLogin';

const LoginForm = () => {
  const {
    employeeCode,
    password,
    isValid,
    setEmployeeCode,
    setPassword,
    handleLogin,
  } = useLogin();

  return (
    <Box
      component="form"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >

      <h1 style={{ textAlign: 'center' }}>ログイン</h1>

      <TextField
        label="社員番号"
        value={employeeCode}
        onChange={(e) => setEmployeeCode(e.target.value)}
        fullWidth
      />

      <TextField
        label="パスワード"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
      />

      <Button
        variant="contained"
        size="large"
        disabled={!isValid}
        onClick={handleLogin}
      >
        ログイン
      </Button>
    </Box>
  );
};

export default LoginForm;