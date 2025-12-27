// Core entity types for the IDP platform

export type UserRole = 'developer' | 'platform-admin' | 'security';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
}

export type ApplicationStatus = 'active' | 'inactive' | 'deploying' | 'failed';

export interface Application {
    id: string;
    name: string;
    description?: string;
    repository: string;
    status: ApplicationStatus;
    lastDeployed?: Date;
    createdAt: Date;
    updatedAt: Date;
    owner: string;
    team?: string;
}

export type DeploymentStatus = 'healthy' | 'failed' | 'pending' | 'deploying' | 'rolled-back';
export type Environment = 'development' | 'staging' | 'production';

export interface Deployment {
    id: string;
    applicationId: string;
    applicationName: string;
    status: DeploymentStatus;
    environment: Environment;
    version: string;
    deployedBy: string;
    timestamp: Date;
    duration?: number;
    commitHash?: string;
    commitMessage?: string;
}

export type InfrastructureType = 'database' | 'cache' | 'queue' | 'storage' | 'compute';
export type InfrastructureStatus = 'requested' | 'approved' | 'provisioning' | 'ready' | 'failed' | 'rejected';

export interface InfrastructureRequest {
    id: string;
    type: InfrastructureType;
    name: string;
    description: string;
    status: InfrastructureStatus;
    requestedBy: string;
    requestedAt: Date;
    approvedBy?: string;
    approvedAt?: Date;
    provisionedAt?: Date;
    config: Record<string, any>;
    environment: Environment;
}

export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';

export interface LogEntry {
    id: string;
    timestamp: Date;
    level: LogLevel;
    service: string;
    message: string;
    metadata?: Record<string, any>;
    traceId?: string;
}

export interface Metric {
    name: string;
    value: number;
    unit?: string;
    timestamp: Date;
    labels?: Record<string, string>;
}

export interface DashboardMetrics {
    deploymentFrequency: {
        total: number;
        successful: number;
        failed: number;
        trend: number; // percentage change
    };
    errorRate: {
        current: number;
        average: number;
        trend: number;
    };
    costs: {
        total: number;
        byService: Record<string, number>;
        trend: number;
    };
}

export interface CostBreakdown {
    service: string;
    amount: number;
    currency: string;
    period: string;
    details?: Record<string, number>;
}

export interface Settings {
    userId: string;
    theme: 'light' | 'dark' | 'system';
    notifications: {
        email: boolean;
        slack: boolean;
        deployments: boolean;
        infrastructure: boolean;
        costs: boolean;
    };
    preferences: {
        defaultEnvironment: Environment;
        timezone: string;
    };
}

// API Response types
export interface ApiResponse<T> {
    data: T;
    message?: string;
    success: boolean;
}

export interface ApiError {
    message: string;
    code: string;
    details?: any;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    hasMore: boolean;
}
