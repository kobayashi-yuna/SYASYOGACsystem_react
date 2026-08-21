// React Routerからルーティングに必要なコンポーネントをインポート
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// 各ページコンポーネントをインポート
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* ルートURL(/)にアクセス → ログインページを表示 */}
        <Route path="/" element={<LoginPage />} />

        {/* /dashboardにアクセス → ダッシュボードを表示 */}
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;