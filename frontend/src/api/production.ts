const API_BASE = 'http://localhost:8000/api';

export interface ProductionData {
    hourly_labels: string[];
    hourly_data: number[];
    daily_labels: string[];
    daily_data: number[];
    monthly_labels: string[];
    monthly_data: number[];
    yearly_current: number;
    yearly_previous: number;
    daily_total: number;
    monthly_total: number;
    weekly_total: number;
    error?: string;
}

export async function fetchProductionData(
    date: string,
    deviceId?: string,
    interval?: string,
): Promise<ProductionData> {
    const params = new URLSearchParams({
        date,
        ...(deviceId && { device_id: deviceId }),
        ...(interval && { interval }),
    });

    const res = await fetch(`${API_BASE}/production/?${params.toString()}`);
    if (!res.ok) {
        const error = await res.json().catch(() => ({ error: 'فشل في جلب بيانات الإنتاج' }));
        throw new Error(error.error || 'فشل في جلب بيانات الإنتاج');
    }
    return res.json();
}

export interface DailyRecord {
    date: string;
    quantity: number;
}

export interface DailyRangeResponse {
    data: DailyRecord[];
    total: number;
    count: number;
    error?: string;
}

export async function fetchDailyRange(
    fromDate: string,
    toDate: string,
    deviceId?: string,
): Promise<DailyRangeResponse> {
    const params = new URLSearchParams({
        from_date: fromDate,
        to_date: toDate,
        ...(deviceId && { device_id: deviceId }),
    });

    const res = await fetch(`${API_BASE}/production/daily-range/?${params.toString()}`);
    if (!res.ok) {
        const error = await res.json().catch(() => ({ error: 'فشل في جلب البيانات' }));
        throw new Error(error.error || 'فشل في جلب البيانات');
    }
    return res.json();
}
