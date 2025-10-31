import creditcard_sprite from "/creditcard_sprite.png";

import { AppRoutes } from "./AppRoutes";
import { Header } from "./components/share/Header";
import { Button } from "./components/share/Button";
import { useAtmStore } from "./store/useAtmStore";
import { useNavigate } from "react-router-dom";

function App() {
  const { pin, savedPin, setLoggedIn, setPin, reset } = useAtmStore();
  const navigate = useNavigate();
  const handleLogin = () => {
    if (!pin && pin.length < 4) return;

    if (pin === savedPin) {
      setLoggedIn(true);
      navigate("/dashboard");
    }
  };
  const handleExit = () => {
    setPin("");
    setLoggedIn(false);
  };
  const handleReset = () => {
    reset();
    navigate("/");
  };

  return (
    <main className="w-2xl flex flex-col items-center justify-center  mx-0">
      <Header />
      <div className="flex  w-full bg-amber-50 items-center justify-center p-4 max-w-xl">
        <div className="flex text-slate-700 max-w-lg w-full justify-between gap-4">
          <div className="flex gap-2 flex-col justify-end items-start  z-20 text-white w-60 -mr-36">
            <Button label="Enter" onClick={handleLogin} />
            <Button label="Withdraw" onClick={() => navigate("/withdraw")} />
            <Button label="Deposit" onClick={() => navigate("/deposit")} />
          </div>
          <div className="flex flex-col flex-1 items-center">
            <picture className="w-full">
              <img
                src={creditcard_sprite}
                className="object-cover w-full"
                alt="graffiti"
              />
            </picture>
            <div className="flex h-96 w-full border-8 border-solid border-slate-400 mt-4 bg-secondary justify-center py-6 px-2">
              <AppRoutes />
            </div>
          </div>
          <div className="flex gap-2 flex-col justify-end z-40 text-white w-60 -ml-32">
            <Button label="Exit" isLeft onClick={handleExit} />
            <Button label="Reset" isLeft onClick={handleReset} />
            <Button
              label="Balance"
              isLeft
              onClick={() => navigate("/balance")}
            />
            <Button
              label="Re-Enter PIN"
              isLeft
              onClick={() => navigate("/re-enter")}
            />
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
