/**
 * アプリ全体で共有するログイン状態を一元管理
 */

// Zustandを使用してログイン状態を管理するストアを定義
import { create } from 'zustand';

// 認証状態の型定義
type AuthState = {
  isLoggedIn: boolean;        // ログイン状態（true: ログイン中, false: ログアウト中）
  employeeCode: string;       // ログイン中の従業員コード
  login: (employeeCode: string) => void;  // ログイン処理を行う関数
  logout: () => void;         // ログアウト処理を行う関数
};

// Zustandストアを作成
export const useAuthStore = create<AuthState>((set) => ({
  // 初期状態: 未ログイン、従業員コードは空文字
  isLoggedIn: false,
  employeeCode: '',

  // ログイン処理: 従業員コードを受け取り、ログイン状態をtrueに設定
  login: (employeeCode) =>
    set({
      isLoggedIn: true,       // ログイン状態をtrueに更新
      employeeCode,           // 受け取った従業員コードを保存
    }),

  // ログアウト処理: ログイン状態をfalseに戻し、従業員コードをクリア
  logout: () =>
    set({
      isLoggedIn: false,      // ログイン状態をfalseに更新
      employeeCode: '',       // 従業員コードを空文字にリセット
    }),
}));