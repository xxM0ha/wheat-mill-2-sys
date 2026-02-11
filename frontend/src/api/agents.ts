const API_BASE = 'http://localhost:8000/api';

export interface Agent {
    group: string;
    number: string;
    quantity: string;
    date: string;
    agent_number: string;
    agent_name: string;
    address: string;
    center_number: string;
    center_name: string;
    carrier_name: string;
}

export interface AgentsResponse {
    agents: Agent[];
    total: number;
    headers: string[];
    error?: string;
}

export async function fetchAgents(cookies: string, formData: string): Promise<AgentsResponse> {
    const res = await fetch(`${API_BASE}/agents/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            cookies: cookies,
            form_data: formData,
        }),
    });
    if (!res.ok) {
        const error = await res.json().catch(() => ({ error: 'فشل في جلب البيانات' }));
        throw new Error(error.error || 'فشل في جلب البيانات');
    }
    return res.json();
}
