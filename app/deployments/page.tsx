'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatRelativeTime } from '@/lib/utils';
import type { Deployment, DeploymentStatus } from '@/types';
import { Filter } from 'lucide-react';
import { useState } from 'react';

export default function DeploymentsPage() {
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [envFilter, setEnvFilter] = useState<string>('all');

    // Mock data
    const deployments: Deployment[] = [
        {
            id: '1',
            applicationId: '1',
            applicationName: 'api-gateway',
            status: 'healthy',
            environment: 'production',
            version: 'v2.3.1',
            deployedBy: 'john.doe@company.com',
            timestamp: new Date('2025-12-27T09:30:00'),
            duration: 245,
            commitHash: 'abc123f',
            commitMessage: 'feat: add rate limiting',
        },
        {
            id: '2',
            applicationId: '2',
            applicationName: 'user-service',
            status: 'healthy',
            environment: 'staging',
            version: 'v1.8.0',
            deployedBy: 'jane.smith@company.com',
            timestamp: new Date('2025-12-27T08:15:00'),
            duration: 180,
            commitHash: 'def456a',
            commitMessage: 'fix: authentication bug',
        },
        {
            id: '3',
            applicationId: '3',
            applicationName: 'payment-service',
            status: 'failed',
            environment: 'production',
            version: 'v3.1.0',
            deployedBy: 'bob.wilson@company.com',
            timestamp: new Date('2025-12-27T07:45:00'),
            duration: 120,
            commitHash: 'ghi789b',
            commitMessage: 'feat: add stripe integration',
        },
        {
            id: '4',
            applicationId: '4',
            applicationName: 'notification-service',
            status: 'deploying',
            environment: 'production',
            version: 'v1.5.2',
            deployedBy: 'alice.johnson@company.com',
            timestamp: new Date('2025-12-27T10:00:00'),
            commitHash: 'jkl012c',
            commitMessage: 'chore: update dependencies',
        },
        {
            id: '5',
            applicationId: '1',
            applicationName: 'api-gateway',
            status: 'healthy',
            environment: 'development',
            version: 'v2.3.0',
            deployedBy: 'john.doe@company.com',
            timestamp: new Date('2025-12-26T15:20:00'),
            duration: 220,
            commitHash: 'mno345d',
            commitMessage: 'test: add integration tests',
        },
    ];

    const filteredDeployments = deployments.filter((deployment) => {
        if (statusFilter !== 'all' && deployment.status !== statusFilter) return false;
        if (envFilter !== 'all' && deployment.environment !== envFilter) return false;
        return true;
    });

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Deployments</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Track and monitor deployment status across environments
                    </p>
                </div>

                {/* Filters */}
                <Card>
                    <div className="flex items-center gap-4">
                        <Filter className="w-5 h-5 text-gray-500" />
                        <div className="flex gap-4 flex-wrap">
                            <div>
                                <label className="block text-sm font-medium mb-1">Status</label>
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                                >
                                    <option value="all">All</option>
                                    <option value="healthy">Healthy</option>
                                    <option value="failed">Failed</option>
                                    <option value="deploying">Deploying</option>
                                    <option value="pending">Pending</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Environment</label>
                                <select
                                    value={envFilter}
                                    onChange={(e) => setEnvFilter(e.target.value)}
                                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                                >
                                    <option value="all">All</option>
                                    <option value="production">Production</option>
                                    <option value="staging">Staging</option>
                                    <option value="development">Development</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Deployments Table */}
                <Card>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 dark:bg-gray-900">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Application
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Environment
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Version
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Deployed By
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Time
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                        Duration
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                {filteredDeployments.map((deployment) => (
                                    <tr
                                        key={deployment.id}
                                        className="hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div>
                                                <div className="font-medium">{deployment.applicationName}</div>
                                                <div className="text-xs text-gray-500 truncate max-w-xs">
                                                    {deployment.commitMessage}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <StatusBadge status={deployment.status} />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="capitalize">{deployment.environment}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <code className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                                                {deployment.version}
                                            </code>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            {deployment.deployedBy.split('@')[0]}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {formatRelativeTime(deployment.timestamp)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {deployment.duration ? `${deployment.duration}s` : '-'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </DashboardLayout>
    );
}
