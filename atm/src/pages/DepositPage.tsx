import ActionComponent, { Actions } from "../components/share/ActionComponent";

export const DepositPage = () => {
  return (
    <div className="flex flex-col items-center  text-white text-xs gap-2 z-50">
      <ActionComponent action={Actions.Deposit} heading="Deposit" />
    </div>
  );
};
