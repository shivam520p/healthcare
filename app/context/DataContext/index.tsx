import React, { createContext, useContext, useState } from 'react';
import { manageAllGetRequest } from '../../utils';
import { useAuth } from '../AuthContext';
import { PrescriptionData } from '../../types';

interface DataContextType {
    isLoading: boolean;
    allPrescription: PrescriptionData[];
    fetchAllPrescription: () => void;
}

const DataContext = createContext<DataContextType | null>(null);

export const DataProvider = ({ children }: { children: React.ReactNode }) => {
    const { token } = useAuth();
    const [isLoading, setIsLoading] = useState(true);
    const [allPrescription, setAllPrescription] = useState<PrescriptionData[]>([])

    const fetchAllPrescription = async () => {
        if (!token) return;
        try {
            const resJson = await manageAllGetRequest(token, 'get-all-prescription');
            if (resJson.success && resJson.data) {
                setAllPrescription(resJson.data)
            }
        } catch (error) {
            console.error("Error to fetch data", error)
        }
        finally {
            setIsLoading(false)
        }
    }
    return (
        <DataContext.Provider
            value={{
                isLoading,
                allPrescription,
                fetchAllPrescription,
            }}
        >
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext)!;
