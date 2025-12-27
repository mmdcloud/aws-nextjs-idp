'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatRelativeTime } from '@/lib/utils';
import type { InfrastructureRequest, InfrastructureType, InfrastructureStatus } from '@/types';
import { Plus, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

export default function InfrastructurePage() {
    const [showRequestModal, setShowRequestModal] = useState(false);

    // Mock data
    const requests: InfrastructureRequest[] = [
        {
            id: '1',
            type: 'database',
            name: 'users-postgres-db',
            description: 'PostgreSQL database for user service',
            status: 'ready',
            requestedBy: 'john.doe@company.com',
            requestedAt: new Date('2025-12-20T10:00:00'),
            approvedBy: 'admin@company.com',
            approvedAt: new Date('2025-12-20T10:30:00'),
            provisionedAt: new Date('2025-12-20T11:00:00'),
            config: { size: 'medium', version: '14.5' },
            environment: 'production',
        },
        {
            id: '2',
            type: 'cache',
            name: 'session-redis',
            description: 'Redis cache for session storage',
            status: 'provisioning',
            requestedBy: 'jane.smith@company.com',
            requestedAt: new Date('2025-12-26T14:00:00'),
            approvedBy: 'admin@company.com',
            approvedAt: new Date('2025-12-26T14:15:00'),
            config: { size: 'small', version: '7.0' },
            environment: 'production',
        },
        {
            id: '3',
            type: 'queue',
            name: 'notification-queue',
            description: 'SQS queue for async notifications',
            status: 'approved',
            requestedBy: 'bob.wilson@company.com',
            requestedAt: new Date('2025-12-27T08:00:00'),
            approvedBy: 'admin@company.com',
            approvedAt: new Date('2025-12-27T08:30:00'),
            config: { messageRetention: '14 days' },
            environment: 'production',
        },
        {
            id: '4',
            type: 'storage',
            name: 'media-s3-bucket',
            description: 'S3 bucket for user media storage',
            status: 'requested',
            requestedBy: 'alice.johnson@company.com',
            requestedAt: new Date('2025-12-27T09:00:00'),
            config: { size: 'unlimited', encryption: true },
            environment: 'production',
        },
    ];

    const getWorkflowStep = (status: InfrastructureStatus) => {
        const steps = ['requested', 'approved', 'provisioning', 'ready'];
        return steps.indexOf(status);
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Infrastructure</h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Request and manage infrastructure resources
                        </p>
                    </div>
                    <Button onClick={() => setShowRequestModal(true)}>
                        <Plus className="w-5 h-5 mr-2" />
                        Request Resource
                    </Button>
                </div>

                {/* Requests List */}
                <div className="space-y-4">
                    {requests.map((request) => (
                        <Card key={request.id}>
                            <div className="space-y-4">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3">
                                            <h3 className="font-semibold text-lg">{request.name}</h3>
                                            <span className="text-sm text-gray-500 capitalize">
                                                ({request.type})
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                            {request.description}
                                        </p>
                                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                            <span>Requested by {request.requestedBy.split('@')[0]}</span>
                                            <span>•</span>
                                            <span>{formatRelativeTime(request.requestedAt)}</span>
                                            <span>•</span>
                                            <span className="capitalize">{request.environment}</span>
                                        </div>
                                    </div>
                                    <StatusBadge status={request.status} />
                                </div>

                                {/* Workflow Progress */}
                                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                                    <div className="flex items-center justify-between">
                                        {['Requested', 'Approved', 'Provisioning', 'Ready'].map((step, index) => {
                                            const currentStep = getWorkflowStep(request.status);
                                            const isCompleted = index <= currentStep;
                                            const isCurrent = index === currentStep;

                                            return (
                                                <div key={step} className="flex items-center flex-1">
                                                    <div className="flex flex-col items-center">
                                                        <div
                                                            className={`w-10 h-10 rounded-full flex items-center justify-center ${isCompleted
                                                                    ? 'bg-success-600 text-white'
                                                                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                                                                }`}
                                                        >
                                                            {isCompleted ? (
                                                                <CheckCircle className="w-6 h-6" />
                                                            ) : (
                                                                <span>{index + 1}</span>
                                                            )}
                                                        </div>
                                                        <span
                                                            className={`text-xs mt-2 ${isCurrent ? 'font-medium' : 'text-gray-500'
                                                                }`}
                                                        >
                                                            {step}
                                                        </span>
                                                    </div>
                                                    {index < 3 && (
                                                        <div
                                                            className={`flex-1 h-1 mx-2 ${isCompleted
                                                                    ? 'bg-success-600'
                                                                    : 'bg-gray-200 dark:bg-gray-700'
                                                                }`}
                                                        />
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Actions */}
                                {request.status === 'requested' && (
                                    <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                                        <Button size="sm" variant="primary">
                                            <CheckCircle className="w-4 h-4 mr-2" />
                                            Approve
                                        </Button>
                                        <Button size="sm" variant="danger">
                                            <XCircle className="w-4 h-4 mr-2" />
                                            Reject
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Request Modal */}
                {showRequestModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
                            <h2 className="text-2xl font-bold mb-4">Request Infrastructure</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Resource Type</label>
                                    <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                                        <option value="database">Database (PostgreSQL, MySQL)</option>
                                        <option value="cache">Cache (Redis, Memcached)</option>
                                        <option value="queue">Queue (SQS, RabbitMQ)</option>
                                        <option value="storage">Storage (S3, EBS)</option>
                                        <option value="compute">Compute (EC2, Lambda)</option>
                                    </select>
                                </div>
                                <Input label="Resource Name" placeholder="my-postgres-db" />
                                <Input label="Description" placeholder="Describe the purpose" />
                                <div>
                                    <label className="block text-sm font-medium mb-1">Environment</label>
                                    <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                                        <option>Development</option>
                                        <option>Staging</option>
                                        <option>Production</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex gap-2 mt-6">
                                <Button onClick={() => setShowRequestModal(false)} className="flex-1">
                                    Submit Request
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => setShowRequestModal(false)}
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
