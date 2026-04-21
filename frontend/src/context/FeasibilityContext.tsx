import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import * as api from '../api/feasibility';

interface WheatShipment {
    id: number;
    quantity: number;
    moisture: number;
}

interface ResultData {
    moisture: number;
    flourPercentage: number;
    branPercentage: number;
}

interface HydroponicResults {
    adjustedTotal: number;
    flourQuantity: number;
    flourPercentage: number;
    branQuantity: number;
    branPercentage: number;
    impuritiesQuantity: number;
    impuritiesPercentage: number;
}

interface PriceData {
    flourPrice: number;
    branPrice: number;
    impuritiesPrice: number;
    bagsPerTon: number;
}

interface WageItem {
    id: number;
    employeeName: string;
    position: string;
    amount: number;
    advance: number;
    date: string;
}

interface ExpenseItem {
    id: number;
    description: string;
    amount: number;
}

interface FeasibilityContextType {
    // Shipments
    shipments: WheatShipment[];
    addShipment: (quantity: number, moisture: number) => Promise<void>;
    removeShipment: (id: number) => Promise<void>;
    updateShipment: (id: number, quantity: number, moisture: number) => Promise<void>;
    totalQuantity: number;
    averageMoisture: number;

    // Results
    resultData: ResultData;
    setResultData: (data: ResultData) => void;
    saveResultData: () => Promise<void>;
    hydroponicResults: HydroponicResults | null;

    // Prices
    priceData: PriceData;
    setPriceData: (data: PriceData) => void;
    savePriceData: () => Promise<void>;

    // Wages
    wages: WageItem[];
    addWage: (employeeName: string, position: string, amount: number, date: string) => Promise<void>;
    removeWage: (id: number) => Promise<void>;
    updateWageAdvance: (id: number, advance: number) => Promise<void>;
    updateWage: (id: number, data: Partial<WageItem>) => Promise<void>;
    totalWages: number;
    totalAdvances: number;

    // Expenses
    expenses: ExpenseItem[];
    addExpense: (description: string, amount: number) => Promise<void>;
    removeExpense: (id: number) => Promise<void>;
    updateExpense: (id: number, description: string, amount: number) => Promise<void>;
    totalExpenses: number;

    // Loading state
    loading: boolean;
}

const FeasibilityContext = createContext<FeasibilityContextType | undefined>(undefined);

export function FeasibilityProvider({ children }: { children: ReactNode }) {
    const [shipments, setShipments] = useState<WheatShipment[]>([]);
    const [resultData, setResultData] = useState<ResultData>({
        moisture: 0,
        flourPercentage: 0,
        branPercentage: 0,
    });
    const [priceData, setPriceData] = useState<PriceData>({
        flourPrice: 0,
        branPrice: 0,
        impuritiesPrice: 0,
        bagsPerTon: 20,
    });
    const [wages, setWages] = useState<WageItem[]>([]);
    const [expenses, setExpenses] = useState<ExpenseItem[]>([]);
    const [loading, setLoading] = useState(true);

    // Load all data from backend on mount
    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);

                const [shipmentsData, resultDataRes, priceDataRes, wagesData, expensesData] = await Promise.all([
                    api.fetchShipments(),
                    api.fetchResultData(),
                    api.fetchPriceData(),
                    api.fetchFlourWages(),
                    api.fetchFlourExpenses(),
                ]);

                setShipments(shipmentsData.map(s => ({
                    id: s.id,
                    quantity: s.quantity,
                    moisture: s.moisture,
                })));

                setResultData({
                    moisture: resultDataRes.moisture,
                    flourPercentage: resultDataRes.flour_percentage,
                    branPercentage: resultDataRes.bran_percentage,
                });

                setPriceData({
                    flourPrice: priceDataRes.flour_price,
                    branPrice: priceDataRes.bran_price,
                    impuritiesPrice: priceDataRes.impurities_price,
                    bagsPerTon: priceDataRes.bags_per_ton || 20,
                });

                setWages(wagesData.map(w => ({
                    id: w.id,
                    employeeName: w.employee_name,
                    position: w.position,
                    amount: w.amount,
                    advance: w.advance || 0,
                    date: w.date,
                })));

                setExpenses(expensesData.map(e => ({
                    id: e.id,
                    description: e.description,
                    amount: e.amount,
                })));
            } catch (error) {
                console.error('Failed to load data:', error);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    // Add shipment via API
    const addShipment = useCallback(async (quantity: number, moisture: number) => {
        const created = await api.createShipment({ quantity, moisture });
        setShipments(prev => [...prev, {
            id: created.id,
            quantity: created.quantity,
            moisture: created.moisture,
        }]);
    }, []);

    // Remove shipment via API
    const removeShipment = useCallback(async (id: number) => {
        await api.deleteShipment(id);
        setShipments(prev => prev.filter(s => s.id !== id));
    }, []);

    // Update shipment via API
    const updateShipment = useCallback(async (id: number, quantity: number, moisture: number) => {
        const updated = await api.updateShipment(id, { quantity, moisture });
        setShipments(prev => prev.map(s => s.id === id ? {
            id: updated.id,
            quantity: updated.quantity,
            moisture: updated.moisture,
        } : s));
    }, []);

    // Save result data to API
    const saveResultData = useCallback(async () => {
        await api.updateResultData({
            moisture: resultData.moisture,
            flour_percentage: resultData.flourPercentage,
            bran_percentage: resultData.branPercentage,
        });
    }, [resultData]);

    // Save price data to API
    const savePriceData = useCallback(async () => {
        await api.updatePriceData({
            flour_price: priceData.flourPrice,
            bran_price: priceData.branPrice,
            impurities_price: priceData.impuritiesPrice,
            bags_per_ton: priceData.bagsPerTon,
        });
    }, [priceData]);

    // Add wage via API
    const addWage = useCallback(async (employeeName: string, position: string, amount: number, date: string) => {
        const created = await api.createFlourWage({ employee_name: employeeName, position, amount, date });
        setWages(prev => [...prev, {
            id: created.id,
            employeeName: created.employee_name,
            position: created.position,
            amount: created.amount,
            advance: created.advance || 0,
            date: created.date,
        }]);
    }, []);

    // Remove wage via API
    const removeWage = useCallback(async (id: number) => {
        await api.deleteFlourWage(id);
        setWages(prev => prev.filter(w => w.id !== id));
    }, []);

    // Update wage advance via API
    const updateWageAdvance = useCallback(async (id: number, advance: number) => {
        const updated = await api.updateFlourWage(id, { advance });
        setWages(prev => prev.map(w => w.id === id ? {
            ...w,
            advance: updated.advance || 0,
        } : w));
    }, []);

    // Update generic wage data via API
    const updateWage = useCallback(async (id: number, data: Partial<WageItem>) => {
        const apiData: any = {};
        if (data.employeeName) apiData.employee_name = data.employeeName;
        if (data.position) apiData.position = data.position;
        if (data.amount !== undefined) apiData.amount = data.amount;
        if (data.advance !== undefined) apiData.advance = data.advance;
        if (data.date) apiData.date = data.date;

        const updated = await api.updateFlourWage(id, apiData);
        setWages(prev => prev.map(w => w.id === id ? {
            ...w,
            employeeName: updated.employee_name,
            position: updated.position,
            amount: updated.amount,
            advance: updated.advance,
            date: updated.date,
        } : w));
    }, []);

    // Add expense via API
    const addExpense = useCallback(async (description: string, amount: number) => {
        const created = await api.createFlourExpense({ description, amount });
        setExpenses(prev => [...prev, {
            id: created.id,
            description: created.description,
            amount: created.amount,
        }]);
    }, []);

    // Remove expense via API
    const removeExpense = useCallback(async (id: number) => {
        await api.deleteFlourExpense(id);
        setExpenses(prev => prev.filter(e => e.id !== id));
    }, []);

    // Update expense via API
    const updateExpense = useCallback(async (id: number, description: string, amount: number) => {
        const updated = await api.updateFlourExpense(id, { description, amount });
        setExpenses(prev => prev.map(e => e.id === id ? {
            id: updated.id,
            description: updated.description,
            amount: updated.amount,
        } : e));
    }, []);

    // Calculate total quantity and average moisture
    const totalQuantity = shipments.reduce((sum, s) => sum + s.quantity, 0);
    const averageMoisture = shipments.length > 0
        ? shipments.reduce((sum, s) => sum + s.moisture, 0) / shipments.length
        : 0;

    const totalWages = wages.reduce((sum, w) => sum + w.amount, 0);
    const totalAdvances = wages.reduce((sum, w) => sum + w.advance, 0);
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

    // Calculate impurities percentage
    const impuritiesPercentage = Math.max(
        0,
        100 - resultData.flourPercentage - resultData.branPercentage
    );

    // Calculate hydroponic results (water growth)
    const hydroponicResults: HydroponicResults | null = totalQuantity > 0 ? (() => {
        const adjustedTotal = totalQuantity * (1 + resultData.moisture / 100);

        const flourQuantity = (adjustedTotal * resultData.flourPercentage) / 100;
        const branQuantity = (adjustedTotal * resultData.branPercentage) / 100;
        const impuritiesQuantity = (adjustedTotal * impuritiesPercentage) / 100;

        return {
            adjustedTotal,
            flourQuantity,
            flourPercentage: resultData.flourPercentage,
            branQuantity,
            branPercentage: resultData.branPercentage,
            impuritiesQuantity,
            impuritiesPercentage,
        };
    })() : null;

    return (
        <FeasibilityContext.Provider
            value={{
                shipments,
                addShipment,
                removeShipment,
                updateShipment,
                totalQuantity,
                averageMoisture,
                resultData,
                setResultData,
                saveResultData,
                hydroponicResults,
                priceData,
                setPriceData,
                savePriceData,
                wages,
                addWage,
                removeWage,
                updateWageAdvance,
                updateWage,
                totalWages,
                totalAdvances,
                expenses,
                addExpense,
                removeExpense,
                updateExpense,
                totalExpenses,
                loading,
            }}
        >
            {children}
        </FeasibilityContext.Provider>
    );
}

export function useFeasibility() {
    const context = useContext(FeasibilityContext);
    if (context === undefined) {
        throw new Error('useFeasibility must be used within a FeasibilityProvider');
    }
    return context;
}
