import axios, { AxiosInstance, AxiosError } from 'axios';
import type {
    Application,
    Deployment,
    InfrastructureRequest,
    LogEntry,
    DashboardMetrics,
    CostBreakdown,
    Settings,
    ApiResponse,
    PaginatedResponse,
} from '@/types';

class ApiClient {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api',
            headers: {
                'Content-Type': 'application/json',
            },
            timeout: 30000,
        });

        // Request interceptor
        this.client.interceptors.request.use(
            (config) => {
                // Add auth token if available
                if (typeof window !== 'undefined') {
                    const token = localStorage.getItem('auth_token');
                    if (token) {
                        config.headers.Authorization = `Bearer ${token}`;
                    }
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        // Response interceptor
        this.client.interceptors.response.use(
            (response) => response,
            async (error: AxiosError) => {
                if (error.response?.status === 401) {
                    // Handle unauthorized - redirect to login
                    if (typeof window !== 'undefined') {
                        window.location.href = '/auth/signin';
                    }
                }
                return Promise.reject(error);
            }
        );
    }

    // Applications
    async getApplications(): Promise<Application[]> {
        const { data } = await this.client.get<ApiResponse<Application[]>>('/applications');
        return data.data;
    }

    async getApplication(id: string): Promise<Application> {
        const { data } = await this.client.get<ApiResponse<Application>>(`/applications/${id}`);
        return data.data;
    }

    async createApplication(application: Partial<Application>): Promise<Application> {
        const { data } = await this.client.post<ApiResponse<Application>>('/applications', application);
        return data.data;
    }

    async updateApplication(id: string, application: Partial<Application>): Promise<Application> {
        const { data } = await this.client.put<ApiResponse<Application>>(`/applications/${id}`, application);
        return data.data;
    }

    async deleteApplication(id: string): Promise<void> {
        await this.client.delete(`/applications/${id}`);
    }

    // Deployments
    async getDeployments(filters?: {
        applicationId?: string;
        environment?: string;
        status?: string;
    }): Promise<Deployment[]> {
        const { data } = await this.client.get<ApiResponse<Deployment[]>>('/deployments', {
            params: filters,
        });
        return data.data;
    }

    async getDeployment(id: string): Promise<Deployment> {
        const { data } = await this.client.get<ApiResponse<Deployment>>(`/deployments/${id}`);
        return data.data;
    }

    async createDeployment(deployment: Partial<Deployment>): Promise<Deployment> {
        const { data } = await this.client.post<ApiResponse<Deployment>>('/deployments', deployment);
        return data.data;
    }

    // Infrastructure
    async getInfrastructureRequests(): Promise<InfrastructureRequest[]> {
        const { data } = await this.client.get<ApiResponse<InfrastructureRequest[]>>('/infrastructure');
        return data.data;
    }

    async getInfrastructureRequest(id: string): Promise<InfrastructureRequest> {
        const { data } = await this.client.get<ApiResponse<InfrastructureRequest>>(`/infrastructure/${id}`);
        return data.data;
    }

    async createInfrastructureRequest(request: Partial<InfrastructureRequest>): Promise<InfrastructureRequest> {
        const { data } = await this.client.post<ApiResponse<InfrastructureRequest>>('/infrastructure', request);
        return data.data;
    }

    async updateInfrastructureRequest(
        id: string,
        updates: Partial<InfrastructureRequest>
    ): Promise<InfrastructureRequest> {
        const { data } = await this.client.put<ApiResponse<InfrastructureRequest>>(`/infrastructure/${id}`, updates);
        return data.data;
    }

    async approveInfrastructureRequest(id: string): Promise<InfrastructureRequest> {
        const { data } = await this.client.post<ApiResponse<InfrastructureRequest>>(`/infrastructure/${id}/approve`);
        return data.data;
    }

    async rejectInfrastructureRequest(id: string, reason: string): Promise<InfrastructureRequest> {
        const { data } = await this.client.post<ApiResponse<InfrastructureRequest>>(`/infrastructure/${id}/reject`, {
            reason,
        });
        return data.data;
    }

    // Logs
    async getLogs(filters?: {
        service?: string;
        level?: string;
        startTime?: Date;
        endTime?: Date;
        search?: string;
    }): Promise<PaginatedResponse<LogEntry>> {
        const { data } = await this.client.get<PaginatedResponse<LogEntry>>('/logs', {
            params: filters,
        });
        return data;
    }

    // Metrics
    async getDashboardMetrics(): Promise<DashboardMetrics> {
        const { data } = await this.client.get<ApiResponse<DashboardMetrics>>('/metrics/dashboard');
        return data.data;
    }

    // Costs
    async getCostBreakdown(period?: string): Promise<CostBreakdown[]> {
        const { data } = await this.client.get<ApiResponse<CostBreakdown[]>>('/costs', {
            params: { period },
        });
        return data.data;
    }

    // Settings
    async getSettings(userId: string): Promise<Settings> {
        const { data } = await this.client.get<ApiResponse<Settings>>(`/settings/${userId}`);
        return data.data;
    }

    async updateSettings(userId: string, settings: Partial<Settings>): Promise<Settings> {
        const { data } = await this.client.put<ApiResponse<Settings>>(`/settings/${userId}`, settings);
        return data.data;
    }
}

export const apiClient = new ApiClient();

// Error handling utility
export function handleApiError(error: unknown): string {
    if (axios.isAxiosError(error)) {
        return error.response?.data?.message || error.message || 'An error occurred';
    }
    return 'An unexpected error occurred';
}
