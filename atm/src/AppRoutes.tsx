import { Routes, Route, Navigate } from "react-router";

import { LoginPage } from "./pages/LoginPage";
import { useAtmStore } from "./store/useAtmStore";
import { DashboardPage } from "./pages/DashboardPage";
import { BalancePage } from "./pages/BalancePage";
import { WithdrawPage } from "./pages/WithdrawPage";
import { DepositPage } from "./pages/DepositPage";
import ReEnterPage from "./pages/ReEnterPage";

export const AppRoutes = () => {
  const { isLoggedIn } = useAtmStore();
  return (
    <Routes>
      {!isLoggedIn && <Route path="*" element={<Navigate to="/" replace />} />}
      {<Route index element={<LoginPage />} />}
      {isLoggedIn && (
        <>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/balance" element={<BalancePage />} />
          <Route path="/withdraw" element={<WithdrawPage />} />
          <Route path="/deposit" element={<DepositPage />} />
          <Route path="/re-enter" element={<ReEnterPage />} />
        </>
      )}
    </Routes>
  );
};
