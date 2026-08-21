// ログイン後の画面
import { useAuthStore } from '../features/auth/store/authStore';

const DashboardPage = () => {
  const employeeCode = useAuthStore((state) => state.employeeCode);
  const logout = useAuthStore((state) => state.logout);

  return (
    <main>
      <h1>ダッシュボード</h1>

      <p>社員番号：{employeeCode}</p>

      <button type="button" onClick={logout}>
        ログアウト
      </button>
    </main>
  );
};

export default DashboardPage;