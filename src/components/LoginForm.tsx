// MUIのUIコンポーネントをインポート
import { Box, Button, TextField } from '@mui/material';
// ログイン処理とフォーム状態を管理するカスタムフックをインポート
import { useLogin } from '../features/auth/hooks/useLogin';

const LoginForm = () => {
  // useLoginフックからフォームの状態と処理を取得
  const {
    employeeCode,      // 従業員コードの入力値
    password,          // パスワードの入力値
    isValid,           // 入力が有効かどうか（両方入力済みか）
    setEmployeeCode,   // 従業員コードを更新する関数
    setPassword,       // パスワードを更新する関数
    handleLogin,       // ログイン処理を実行する関数
  } = useLogin();

  return (
    // Box: form要素として縦方向に配置し、要素間の間隔を設定
    <Box
      component="form"   // 実際のHTML要素は<form>として描画
      sx={{
        display: 'flex',          // フレックスボックスでレイアウト
        flexDirection: 'column',  // 縦方向に要素を並べる
        gap: 2,                   // 要素間の間隔をテーマのスペーシング2倍に設定
      }}
    >
      {/* 従業員コード入力フィールド */}
      <TextField
        label="社員番号"                          // フィールドのラベル
        value={employeeCode}                      // 入力値をフックのstateにバインド
        onChange={(e) => setEmployeeCode(e.target.value)}  // 入力値をstateに反映
        fullWidth                                 // 親要素の幅いっぱいに広げる
      />

      {/* パスワード入力フィールド（マスク表示） */}
      <TextField
        label="パスワード"
        type="password"                           // 入力内容を伏せ字で表示
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
      />

      {/* ログインボタン: 入力が不完全な場合は無効化 */}
      <Button
        variant="contained"   // 塗りつぶしスタイルのボタン
        size="large"          // 大きめのボタンサイズ
        disabled={!isValid}   // 入力が揃っていないときはクリック不可
        onClick={handleLogin} // クリックでログイン処理を実行
      >
        ログイン
      </Button>
    </Box>
  );
};

export default LoginForm;
