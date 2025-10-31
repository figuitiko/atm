import type { StateCreator } from "zustand";
import { create as actualCreate } from "zustand";

const storeResetFns = new Set<() => void>();

export const create = (<T>() => {
  return (stateCreator: StateCreator<T>) => {
    const store = actualCreate(stateCreator);
    storeResetFns.add(() => {
      store.setState(store.getInitialState(), true);
    });
    return store;
  };
}) as typeof actualCreate;

type AtmState = {
  balance: number;
  username: string;
  savedPin: string;
  pin: string;
  isLoggedIn?: boolean;
};

type AtmActions = {
  withDraw: (qty: number) => void;
  deposit: (qty: number) => void;
  setPin: (pin: string) => void;
  setSavedPin: (pin: string) => void;
  setLoggedIn: (isLoggedIn: boolean) => void;
  reset: () => void;
};

export const useAtmStore = create<AtmState & AtmActions>()(
  (set, get, store) => ({
    username: "Peter Parker",
    balance: 10000,
    pin: "",
    savedPin: "1234",
    setPin: (pin: string) => {
      set({ pin });
    },
    setSavedPin: (pin: string) => {
      set({ savedPin: pin });
    },
    setLoggedIn: (isLoggedIn: boolean) => {
      set({ isLoggedIn });
    },
    withDraw: (qty: number) => {
      set({ balance: get().balance - qty });
    },
    deposit: (qty: number) => {
      set({ balance: get().balance + qty });
    },
    reset: () => {
      set(store.getInitialState());
    },
  })
);
