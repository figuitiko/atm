import { useAtmStore } from "../store/useAtmStore";

export const BalancePage = () => {
  const { balance, username } = useAtmStore();
  return (
    <div className="flex flex-col items-center  text-white text-xs gap-2">
      <h1 className="text-lg">{username}</h1>
      <span>here is your balance</span>
      <span className="text-red-400 text-lg">${balance.toFixed(2)}</span>
    </div>
  );
};
