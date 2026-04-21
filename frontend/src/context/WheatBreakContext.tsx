import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import * as api from '../api/wheatBreak';

interface WBShipment {
    id: number;
    quantity: number;
    price: number;
}

interface WBResultData {
    wheatBreakPercentage: number;
}

interface WBResults {
    totalQuantity: number;
    wheatBreakQuantity: number;
    wheatBreakPercentage: number;
    impuritiesQuantity: number;
    impuritiesPercentage: number;
}

interface WBPriceData {
    wheatBreakPrice: number;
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

interface WheatBreakContextType {
    // Shipments
    shipments: WBShipment[];
    addShipment: (quantity: number, price: number) => Promise<void>;
    removeShipment: (id: number) => Promise<void>;
    updateShipment: (id: number, quantity: number, price: number) => Promise<void>;
    totalQuantity: number;
    averagePrice: number;

    // Results (NO water growth)
    resultData: WBResultData;
    setResultData: (data: WBResultData) => void;
    saveResultData: () => Promise<void>;
    wbResults: WBResults | null;

    // Prices
    priceData: WBPriceData;
    setPriceData: (data: WBPriceData) => void;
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

const WheatBreakContext = createContext<WheatBreakContextType | undefined>(undefined);

export function WheatBreakProvider({ children }: { children: ReactNode }) {
    const [shipments, setShipments] = useState<WBShipment[]>([]);
    const [resultData, setResultData] = useState<WBResultData>({
        wheatBreakPercentage: 0,
    });
    const [priceData, setPriceData] = useState<WBPriceData>({
        wheatBreakPrice: 0,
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
                    api.fetchWBShipments(),
                    api.fetchWBResultData(),
                    api.fetchWBPriceData(),
                    api.fetchWBWages(),
                    api.fetchWBExpenses(),
                ]);

                setShipments(shipmentsData.map(s => ({
                    id: s.id,
                    quantity: s.quantity,
                    price: s.price,
                })));

                setResultData({
                    wheatBreakPercentage: resultDataRes.wheat_break_percentage,
                });

                setPriceData({
                    wheatBreakPrice: priceDataRes.wheat_break_price,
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
                console.error('Failed to load wheat break data:', error);
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, []);

    // Add shipment via API
    const addShipment = useCallback(async (quantity: number, price: number) => {
        const created = await api.createWBShipment({ quantity, price });
        setShipments(prev => [...prev, {
            id: created.id,
            quantity: created.quantity,
            price: created.price,
        }]);
    }, []);

    // Remove shipment via API
    const removeShipment = useCallback(async (id: number) => {
        await api.deleteWBShipment(id);
        setShipments(prev => prev.filter(s => s.id !== id));
    }, []);

    // Update shipment via API
    const updateShipment = useCallback(async (id: number, quantity: number, price: number) => {
        const updated = await api.updateWBShipment(id, { quantity, price });
        setShipments(prev => prev.map(s => s.id === id ? {
            id: updated.id,
            quantity: updated.quantity,
            price: updated.price,
        } : s));
    }, []);

    // Save result data to API
    const saveResultData = useCallback(async () => {
        await api.updateWBResultData({
            wheat_break_percentage: resultData.wheatBreakPercentage,
        });
    }, [resultData]);

    // Save price data to API
    const savePriceData = useCallback(async () => {
        await api.updateWBPriceData({
            wheat_break_price: priceData.wheatBreakPrice,
            impurities_price: priceData.impuritiesPrice,
            bags_per_ton: priceData.bagsPerTon,
        });
    }, [priceData]);

    // Add wage via API
    const addWage = useCallback(async (employeeName: string, position: string, amount: number, date: string) => {
        const created = await api.createWBWage({ employee_name: employeeName, position, amount, date });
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
        await api.deleteWBWage(id);
        setWages(prev => prev.filter(w => w.id !== id));
    }, []);

    // Update wage advance via API
    const updateWageAdvance = useCallback(async (id: number, advance: number) => {
        const updated = await api.updateWBWage(id, { advance });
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

        const updated = await api.updateWBWage(id, apiData);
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
        const created = await api.createWBExpense({ description, amount });
        setExpenses(prev => [...prev, {
            id: created.id,
            description: created.description,
            amount: created.amount,
        }]);
    }, []);

    // Remove expense via API
    const removeExpense = useCallback(async (id: number) => {
        await api.deleteWBExpense(id);
        setExpenses(prev => prev.filter(e => e.id !== id));
    }, []);

    // Update expense via API
    const updateExpense = useCallback(async (id: number, description: string, amount: number) => {
        const updated = await api.updateWBExpense(id, { description, amount });
        setExpenses(prev => prev.map(e => e.id === id ? {
            id: updated.id,
            description: updated.description,
            amount: updated.amount,
        } : e));
    }, []);

    // Calculate total quantity and average price
    const totalQuantity = shipments.reduce((sum, s) => sum + s.quantity, 0);
    const averagePrice = shipments.length > 0
        ? shipments.reduce((sum, s) => sum + s.price, 0) / shipments.length
        : 0;

    const totalWages = wages.reduce((sum, w) => sum + w.amount, 0);
    const totalAdvances = wages.reduce((sum, w) => sum + w.advance, 0);
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

    // Calculate impurities percentage
    const impuritiesPercentage = Math.max(
        0,
        100 - resultData.wheatBreakPercentage
    );

    // Calculate results WITHOUT water growth
    const wbResults: WBResults | null = totalQuantity > 0 ? (() => {
        const wheatBreakQuantity = (totalQuantity * resultData.wheatBreakPercentage) / 100;
        const impuritiesQuantity = (totalQuantity * impuritiesPercentage) / 100;

        return {
            totalQuantity,
            wheatBreakQuantity,
            wheatBreakPercentage: resultData.wheatBreakPercentage,
            impuritiesQuantity,
            impuritiesPercentage,
        };
    })() : null;

    return (
        <WheatBreakContext.Provider
            value={{
                shipments,
                addShipment,
                removeShipment,
                updateShipment,
                totalQuantity,
                averagePrice,
                resultData,
                setResultData,
                saveResultData,
                wbResults,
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
        </WheatBreakContext.Provider>
    );
}

export function useWheatBreak() {
    const context = useContext(WheatBreakContext);
    if (context === undefined) {
        throw new Error('useWheatBreak must be used within a WheatBreakProvider');
    }
    return context;
}
