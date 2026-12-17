import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { key, initial, decode, type State } from "./state";

function load() {
  try {
    const saved = localStorage.getItem(key);
    return { data: saved === null ? initial() : decode(saved), error: "" };
  } catch {
    return {
      data: initial(),
      error:
        "Local data unavailable or invalid. Changes are temporary. Export a backup before restoring.",
    };
  }
}
type Store = {
  data: State;
  save: (patch: Partial<State>, restore?: boolean) => void;
  error: string;
  open: (id: string) => void;
};
const Context = createContext<Store | null>(null);
export const useStore = () => useContext(Context)!;
export function Provider({
  children,
  open,
}: {
  children: ReactNode;
  open: Store["open"];
}) {
  const [state, set] = useState(load);
  useEffect(() => {
    function sync(e: StorageEvent) {
      if (e.key === key) set(load());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function save(patch: Partial<State>, restore = false) {
    const data = { ...state.data, ...patch };
    let error = state.error;
    if (!error || restore) {
      try {
        localStorage.setItem(key, JSON.stringify(data));
        error = "";
      } catch {
        error =
          "Storage full or unavailable. Changes are temporary. Export a backup now.";
      }
    }
    set({ data, error });
  }
  return (
    <Context.Provider value={{ ...state, save, open }}>
      {children}
    </Context.Provider>
  );
}
