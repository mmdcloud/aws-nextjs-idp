'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import type { Application } from '@/types';

export default function ApplicationsPage() {
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Mock data
    const applications: Application[] = [
        {
            id: '1',
            name: 'api-gateway',
            description: 'Main API Gateway service',
            repository: 'https://github.com/org/api-gateway',
            status: 'active',
            lastDeployed: new Date('2025-12-27T09:30:00'),
            createdAt: new Date('2025-01-15'),
            updatedAt: new Date('2025-12-27T09:30:00'),
            owner: 'platform-team',
            team: 'Platform',
        },
        {
            id: '2',
            name: 'user-service',
            description: 'User authentication and management',
            repository: 'https://github.com/org/user-service',
            status: 'active',
            lastDeployed: new Date('2025-12-27T08:15:00'),
            createdAt: new Date('2025-02-01'),
            updatedAt: new Date('2025-12-27T08:15:00'),
            owner: 'backend-team',
            team: 'Backend',
        },
        {
            id: '3',
            name: 'payment-service',
            description: 'Payment processing service',
            repository: 'https://github.com/org/payment-service',
            status: 'failed',
            lastDeployed: new Date('2025-12-27T07:45:00'),
            createdAt: new Date('2025-03-10'),
            updatedAt: new Date('2025-12-27T07:45:00'),
            owner: 'payment-team',
            team: 'Payments',
        },
        {
            id: '4',
            name: 'notification-service',
            description: 'Email and push notifications',
            repository: 'https://github.com/org/notification-service',
            status: 'deploying',
            createdAt: new Date('2025-04-05'),
            updatedAt: new Date('2025-12-27T10:00:00'),
            owner: 'backend-team',
            team: 'Backend',
        },
    ];

    const filteredApps = applications.filter((app) =>
        app.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Applications</h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Manage and monitor your applications
                        </p>
                    </div>
                    <Button onClick={() => setShowCreateModal(true)}>
                        <Plus className="w-5 h-5 mr-2" />
                        New Application
                    </Button>
                </div>

                {/* Search */}
                <div className="max-w-md">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search applications..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-600 focus:outline-none"
                        />
                    </div>
                </div>

                {/* Applications Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredApps.map((app) => (
                        <Card key={app.id}>
                            <div className="space-y-4">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="font-semibold text-lg">{app.name}</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                            {app.description}
                                        </p>
                                    </div>
                                    <StatusBadge status={app.status} />
                                </div>

                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Team:</span>
                                        <span className="font-medium">{app.team}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Deployed:</span>
                                        <span className="font-medium">
                                            {app.lastDeployed
                                                ? new Date(app.lastDeployed).toLocaleDateString()
                                                : 'Never'}
                                        </span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                    <Button variant="outline" size="sm" className="w-full">
                                        View Details
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Create Modal */}
                {showCreateModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
                            <h2 className="text-2xl font-bold mb-4">Create New Application</h2>
                            <div className="space-y-4">
                                <Input label="Application Name" placeholder="my-service" />
                                <Input label="Description" placeholder="Service description" />
                                <Input label="Repository URL" placeholder="https://github.com/org/repo" />
                                <div>
                                    <label className="block text-sm font-medium mb-1">Team</label>
                                    <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                                        <option>Platform</option>
                                        <option>Backend</option>
                                        <option>Frontend</option>
                                        <option>Payments</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex gap-2 mt-6">
                                <Button onClick={() => setShowCreateModal(false)} className="flex-1">
                                    Create
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => setShowCreateModal(false)}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
