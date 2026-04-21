const API_BASE = 'http://localhost:8888/api';

// ==================== Shipments ====================

export interface ShipmentAPI {
    id: number;
    quantity: number;
    moisture: number;
    created_at: string;
}

export async function fetchShipments(): Promise<ShipmentAPI[]> {
    const res = await fetch(`${API_BASE}/shipments/`);
    if (!res.ok) throw new Error('Failed to fetch shipments');
    return res.json();
}

export async function createShipment(data: { quantity: number; moisture: number }): Promise<ShipmentAPI> {
    const res = await fetch(`${API_BASE}/shipments/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create shipment');
    return res.json();
}

export async function deleteShipment(id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/shipments/${id}/`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete shipment');
}

export async function updateShipment(id: number, data: Partial<{ quantity: number; moisture: number }>): Promise<ShipmentAPI> {
    const res = await fetch(`${API_BASE}/shipments/${id}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update shipment');
    return res.json();
}

// ==================== Result Data ====================

export interface ResultDataAPI {
    id: number;
    moisture: number;
    flour_percentage: number;
    bran_percentage: number;
    impurities_percentage: number;
    updated_at: string;
}

export async function fetchResultData(): Promise<ResultDataAPI> {
    const res = await fetch(`${API_BASE}/results/`);
    if (!res.ok) throw new Error('Failed to fetch result data');
    return res.json();
}

export async function updateResultData(data: {
    moisture: number;
    flour_percentage: number;
    bran_percentage: number;
}): Promise<ResultDataAPI> {
    const res = await fetch(`${API_BASE}/results/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update result data');
    return res.json();
}

// ==================== Price Data ====================

export interface PriceDataAPI {
    id: number;
    flour_price: number;
    bran_price: number;
    impurities_price: number;
    bags_per_ton: number;
    updated_at: string;
}

export async function fetchPriceData(): Promise<PriceDataAPI> {
    const res = await fetch(`${API_BASE}/prices/`);
    if (!res.ok) throw new Error('Failed to fetch price data');
    return res.json();
}

export async function updatePriceData(data: {
    flour_price: number;
    bran_price: number;
    impurities_price: number;
    bags_per_ton: number;
}): Promise<PriceDataAPI> {
    const res = await fetch(`${API_BASE}/prices/`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update price data');
    return res.json();
}

// ==================== Wages ====================

export interface WageAPI {
    id: number;
    employee_name: string;
    position: string;
    amount: number;
    advance: number;
    date: string;
    created_at: string;
}

export async function fetchFlourWages(): Promise<WageAPI[]> {
    const res = await fetch(`${API_BASE}/wages/`);
    if (!res.ok) throw new Error('Failed to fetch wages');
    return res.json();
}

export async function createFlourWage(data: { employee_name: string; position: string; amount: number; date: string }): Promise<WageAPI> {
    const res = await fetch(`${API_BASE}/wages/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create wage');
    return res.json();
}

export async function deleteFlourWage(id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/wages/${id}/`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete wage');
}

export async function updateFlourWage(id: number, data: Partial<{ employee_name: string; position: string; amount: number; advance: number; date: string }>): Promise<WageAPI> {
    const res = await fetch(`${API_BASE}/wages/${id}/update/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update wage');
    return res.json();
}

// ==================== Expenses ====================

export interface ExpenseAPI {
    id: number;
    description: string;
    amount: number;
    created_at: string;
}

export async function fetchFlourExpenses(): Promise<ExpenseAPI[]> {
    const res = await fetch(`${API_BASE}/expenses/`);
    if (!res.ok) throw new Error('Failed to fetch expenses');
    return res.json();
}

export async function createFlourExpense(data: { description: string; amount: number }): Promise<ExpenseAPI> {
    const res = await fetch(`${API_BASE}/expenses/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create expense');
    return res.json();
}

export async function deleteFlourExpense(id: number): Promise<void> {
    const res = await fetch(`${API_BASE}/expenses/${id}/`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete expense');
}

export async function updateFlourExpense(id: number, data: Partial<{ description: string; amount: number }>): Promise<ExpenseAPI> {
    const res = await fetch(`${API_BASE}/expenses/${id}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update expense');
    return res.json();
}
