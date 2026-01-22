import React, { ReactNode } from "react";
import { AuthProvider } from "../AuthContext";
import { ActionProvider } from "../ActionContext";
import { DataProvider } from "../DataContext";

const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    return (
        <AuthProvider>
            <ActionProvider>
                <DataProvider>
                    {children}
                </DataProvider>
            </ActionProvider>
        </AuthProvider>
    );
};

export default ContextProvider;
