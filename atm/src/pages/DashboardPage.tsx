import { useAtmStore } from "../store/useAtmStore";

export const DashboardPage = () => {
  const { username } = useAtmStore();
  return (
    <div className="flex flex-col items-center  text-white text-xs">
      <h1 className="text-lg">Hi , {username}!</h1>
      <p>You are now logged in to your account.</p>
      <p>Please make a choice</p>
    </div>
  );
};
