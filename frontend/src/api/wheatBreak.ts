const API_BASE = 'http://localhost:8888/api';

// ==================== Wheat Break Shipments ====================

export interface WBShipmentAPI {
    id: number;
    quantity: number;
    price: number;
    created_at: string;
}

export async function fetchWBShipments(): Promise<WBShipmentAPI[]> {
    const res = await fetch(`${API_BASE}/wb/shipments/`);
    if (!res.ok) throw new Error('Failed to fetch wheat break shipments');
    return res.json();
}

export async function createWBShipment(data: { quantity: number; price: number }): Promise<WBShipmentAPI> {
    const res = await fetch(`${API_BASE}/wb/shipments/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create wheat break shipment');
    return res.json();
}

export async function deleteWBShipment(id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/wb/shipments/${id}/`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete wheat break shipment');
}

export async function updateWBShipment(id: number, data: Partial<{ quantity: number; price: number }>): Promise<WBShipmentAPI> {
    const res = await fetch(`${API_BASE}/wb/shipments/${id}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update wheat break shipment');
    return res.json();
}

// ==================== Wheat Break Result Data ====================

export interface WBResultDataAPI {
    id: number;
    wheat_break_percentage: number;
    impurities_percentage: number;
    updated_at: string;
}

export async function fetchWBResultData(): Promise<WBResultDataAPI> {
    const res = await fetch(`${API_BASE}/wb/results/`);
    if (!res.ok) throw new Error('Failed to fetch wheat break result data');
    return res.json();
}

export async function updateWBResultData(data: {
    wheat_break_percentage: number;
}): Promise<WBResultDataAPI> {
    const res = await fetch(`${API_BASE}/wb/results/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update wheat break result data');
    return res.json();
}

// ==================== Wheat Break Price Data ====================

export interface WBPriceDataAPI {
    id: number;
    wheat_break_price: number;
    impurities_price: number;
    bags_per_ton: number;
    updated_at: string;
}

export async function fetchWBPriceData(): Promise<WBPriceDataAPI> {
    const res = await fetch(`${API_BASE}/wb/prices/`);
    if (!res.ok) throw new Error('Failed to fetch wheat break price data');
    return res.json();
}

export async function updateWBPriceData(data: {
    wheat_break_price: number;
    impurities_price: number;
    bags_per_ton: number;
}): Promise<WBPriceDataAPI> {
    const res = await fetch(`${API_BASE}/wb/prices/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update wheat break price data');
    return res.json();
}

// ==================== WB Wages ====================

export interface WBWageAPI {
    id: number;
    employee_name: string;
    position: string;
    amount: number;
    advance: number;
    date: string;
    created_at: string;
}

export async function fetchWBWages(): Promise<WBWageAPI[]> {
    const res = await fetch(`${API_BASE}/wb/wages/`);
    if (!res.ok) throw new Error('Failed to fetch WB wages');
    return res.json();
}

export async function createWBWage(data: { employee_name: string; position: string; amount: number; date: string }): Promise<WBWageAPI> {
    const res = await fetch(`${API_BASE}/wb/wages/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create WB wage');
    return res.json();
}

export async function deleteWBWage(id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/wb/wages/${id}/`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete WB wage');
}

export async function updateWBWage(id: number, data: Partial<{ employee_name: string; position: string; amount: number; advance: number; date: string }>): Promise<WBWageAPI> {
    const res = await fetch(`${API_BASE}/wb/wages/${id}/update/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update WB wage');
    return res.json();
}

// ==================== WB Expenses ====================

export interface WBExpenseAPI {
    id: number;
    description: string;
    amount: number;
    created_at: string;
}

export async function fetchWBExpenses(): Promise<WBExpenseAPI[]> {
    const res = await fetch(`${API_BASE}/wb/expenses/`);
    if (!res.ok) throw new Error('Failed to fetch WB expenses');
    return res.json();
}

export async function createWBExpense(data: { description: string; amount: number }): Promise<WBExpenseAPI> {
    const res = await fetch(`${API_BASE}/wb/expenses/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create WB expense');
    return res.json();
}

export async function deleteWBExpense(id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/wb/expenses/${id}/`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete WB expense');
}

export async function updateWBExpense(id: number, data: Partial<{ description: string; amount: number }>): Promise<WBExpenseAPI> {
    const res = await fetch(`${API_BASE}/wb/expenses/${id}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update WB expense');
    return res.json();
}
