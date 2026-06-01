import { createContext, use, useContext, useState } from "react";

const CountContext = createContext()

export function CountProvider({ children }) {
    const [count, setCount] = useState(0)

    return (
        <CountContext.Provider value={{ count, setCount }}>
            {children}
        </CountContext.Provider>
    )
}

function useCount() {
    const context = useContext(CountContext);
    return context;
}

