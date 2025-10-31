import { useAtmStore } from "../store/useAtmStore";

export const LoginPage = () => {
  const { pin, setPin } = useAtmStore();

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
    setPin(value);
  };

  return (
    <div className="z-50">
      <input
        type="text"
        value={pin}
        onChange={handlePinChange}
        maxLength={4}
        className="text-white"
        placeholder="Enter 4-digit PIN"
      />
    </div>
  );
};
