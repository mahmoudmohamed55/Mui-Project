import { createContext, useState } from "react";

export let OpenContext = createContext();
function OpenContextProvider({ children }) {
    let [open, setOpen] = useState(false);
    return <OpenContext.Provider value={{open, setOpen}}>{children}</OpenContext.Provider>;
}
export default OpenContextProvider;