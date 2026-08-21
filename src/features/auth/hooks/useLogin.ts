/**
 * ログインフォームの入力管理とログイン処理を1つのフックに集約
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export const useLogin = () => {
  // 画面遷移を行うためのナビゲーション関数を取得
  const navigate = useNavigate();

  // Zustandストアからログイン処理関数を取得
  const login = useAuthStore((state) => state.login);

  // フォームの入力値を管理するstate
  const [employeeCode, setEmployeeCode] = useState('');  // 従業員コード
  const [password, setPassword] = useState('');          // パスワード

  // 入力チェック: 両方のフィールドが入力されているか判定
  const isValid = employeeCode !== '' && password !== '';

  // ログインボタンが押されたときの処理
  const handleLogin = () => {
    // 入力が不正な場合は処理を中断
    if (!isValid) {
      return;
    }

    // 従業員コードをストアに保存してログイン状態にする
    login(employeeCode);

    // ダッシュボード画面へ遷移
    navigate('/dashboard');
  };

  // フォームの状態と処理を呼び出し元のコンポーネントに返す
  return {
    employeeCode,      // 従業員コードの現在値
    password,          // パスワードの現在値
    isValid,           // 入力が有効かどうか
    setEmployeeCode,   // 従業員コードを更新する関数
    setPassword,       // パスワードを更新する関数
    handleLogin,       // ログイン処理を実行する関数
  };
};