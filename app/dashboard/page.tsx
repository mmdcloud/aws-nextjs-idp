'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useEffect, useState } from 'react';
import { apiClient } from '@/services/api';
import type { DashboardMetrics } from '@/types';
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle, DollarSign, Rocket } from 'lucide-react';
import { Loading } from '@/components/ui/Loading';

export default function DashboardPage() {
    const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadMetrics();
    }, []);

    const loadMetrics = async () => {
        try {
            // Mock data for demonstration
            const mockMetrics: DashboardMetrics = {
                deploymentFrequency: {
                    total: 142,
                    successful: 128,
                    failed: 14,
                    trend: 12.5,
                },
                errorRate: {
                    current: 2.1,
                    average: 3.5,
                    trend: -40,
                },
                costs: {
                    total: 12450,
                    byService: {
                        'Compute': 6800,
                        'Storage': 2100,
                        'Database': 2200,
                        'Networking': 1350,
                    },
                    trend: 8.2,
                },
            };
            setMetrics(mockMetrics);
        } catch (error) {
            console.error('Failed to load metrics:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <DashboardLayout>
                <Loading size="lg" />
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Overview of your platform metrics and recent activity
                    </p>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Deployment Frequency */}
                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Deployments (30d)</p>
                                <p className="text-3xl font-bold mt-2">{metrics?.deploymentFrequency.total}</p>
                                <div className="flex items-center gap-2 mt-2">
                                    <StatusBadge status="healthy" />
                                    <span className="text-sm text-success-600">
                                        {metrics?.deploymentFrequency.successful} successful
                                    </span>
                                </div>
                            </div>
                            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                                <Rocket className="w-6 h-6 text-primary-600" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-success-600" />
                            <span className="text-sm text-success-600">
                                +{metrics?.deploymentFrequency.trend}% from last month
                            </span>
                        </div>
                    </Card>

                    {/* Error Rate */}
                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Error Rate</p>
                                <p className="text-3xl font-bold mt-2">{metrics?.errorRate.current}%</p>
                                <p className="text-sm text-gray-500 mt-2">
                                    Avg: {metrics?.errorRate.average}%
                                </p>
                            </div>
                            <div className="w-12 h-12 bg-success-100 dark:bg-success-900/30 rounded-lg flex items-center justify-center">
                                <CheckCircle className="w-6 h-6 text-success-600" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-2">
                            <TrendingDown className="w-4 h-4 text-success-600" />
                            <span className="text-sm text-success-600">
                                {metrics?.errorRate.trend}% improvement
                            </span>
                        </div>
                    </Card>

                    {/* Costs */}
                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Costs</p>
                                <p className="text-3xl font-bold mt-2">
                                    ${metrics?.costs.total.toLocaleString()}
                                </p>
                                <p className="text-sm text-gray-500 mt-2">
                                    Current month
                                </p>
                            </div>
                            <div className="w-12 h-12 bg-warning-100 dark:bg-warning-900/30 rounded-lg flex items-center justify-center">
                                <DollarSign className="w-6 h-6 text-warning-600" />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-warning-600" />
                            <span className="text-sm text-warning-600">
                                +{metrics?.costs.trend}% from last month
                            </span>
                        </div>
                    </Card>
                </div>

                {/* Cost Breakdown */}
                <Card title="Cost Breakdown by Service">
                    <div className="space-y-4">
                        {metrics?.costs.byService &&
                            Object.entries(metrics.costs.byService).map(([service, cost]) => (
                                <div key={service} className="flex items-center justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-medium">{service}</span>
                                            <span className="text-sm text-gray-600 dark:text-gray-400">
                                                ${cost.toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                            <div
                                                className="bg-primary-600 h-2 rounded-full"
                                                style={{
                                                    width: `${(cost / metrics.costs.total) * 100}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </Card>

                {/* Recent Activity */}
                <Card title="Recent Deployments">
                    <div className="space-y-3">
                        {[
                            { app: 'api-gateway', status: 'healthy', time: '5m ago', env: 'production' },
                            { app: 'user-service', status: 'healthy', time: '12m ago', env: 'staging' },
                            { app: 'payment-service', status: 'failed', time: '1h ago', env: 'production' },
                            { app: 'notification-service', status: 'healthy', time: '2h ago', env: 'production' },
                        ].map((deployment, i) => (
                            <div
                                key={i}
                                className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-900"
                            >
                                <div className="flex items-center gap-3">
                                    <StatusBadge status={deployment.status} />
                                    <div>
                                        <p className="font-medium">{deployment.app}</p>
                                        <p className="text-sm text-gray-500">{deployment.env}</p>
                                    </div>
                                </div>
                                <span className="text-sm text-gray-500">{deployment.time}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </DashboardLayout>
    );
}
