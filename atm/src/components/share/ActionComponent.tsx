import { useNavigate } from "react-router-dom";
import { useAtmStore } from "../../store/useAtmStore";
import { useState } from "react";

export const Actions = {
  Withdraw: "Withdraw",
  Deposit: "Deposit",
} as const;
type ActionComponentProps = {
  action: (typeof Actions)[keyof typeof Actions];
  heading: string;
};

const ActionComponent = ({ action, heading }: ActionComponentProps) => {
  const { balance, withDraw, deposit } = useAtmStore();
  const [value, setValue] = useState("");
  const navigate = useNavigate();

  const handleAction = () => {
    const amount = Number(value);
    if (action === Actions.Withdraw && (amount <= 0 || amount > balance)) {
      return;
    }
    if (action === Actions.Deposit && amount <= 0) {
      return;
    }
    if (action === Actions.Deposit) {
      deposit(amount);
    } else if (action === Actions.Withdraw) {
      withDraw(amount);
    }

    navigate("/balance");
    return;
  };
  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;

    if (Number(val) < 0 || Number(val) > balance) return;
    if (/^\d*$/.test(val)) {
      setValue(val);
    }
  };
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 w-full max-w-md">
      <h1 className="text-2xl font-bold text-gray-800 ">{heading}</h1>
      <span className="text-red-400">
        your current balance is ${balance.toFixed(2)}
      </span>
      <div className="flex flex-col gap-2">
        <div>
          <label
            htmlFor="amount"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Amount:
          </label>
          <input
            value={value}
            onChange={handleOnChange}
            type="number"
            id="amount"
            placeholder="Enter amount to withdraw"
            className="w-full text-slate-700 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>
        <button
          type="button"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          onClick={handleAction}
        >
          {action === Actions.Withdraw ? "Withdraw" : "Deposit"}
        </button>
      </div>
    </div>
  );
};

export default ActionComponent;
