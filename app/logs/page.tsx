'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';
import type { LogEntry, LogLevel } from '@/types';
import { Search, Filter } from 'lucide-react';
import { useState } from 'react';
import { formatDate } from '@/lib/utils';

export default function LogsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [levelFilter, setLevelFilter] = useState<string>('all');
    const [serviceFilter, setServiceFilter] = useState<string>('all');

    // Mock log data
    const logs: LogEntry[] = [
        {
            id: '1',
            timestamp: new Date('2025-12-27T10:03:45'),
            level: 'info',
            service: 'api-gateway',
            message: 'Request processed successfully',
            metadata: { endpoint: '/api/users', method: 'GET', duration: 45 },
            traceId: 'trace-001',
        },
        {
            id: '2',
            timestamp: new Date('2025-12-27T10:03:12'),
            level: 'error',
            service: 'payment-service',
            message: 'Failed to process payment',
            metadata: { error: 'Connection timeout', userId: 'user-123' },
            traceId: 'trace-002',
        },
        {
            id: '3',
            timestamp: new Date('2025-12-27T10:02:58'),
            level: 'warn',
            service: 'user-service',
            message: 'High memory usage detected',
            metadata: { usage: '85%', threshold: '80%' },
            traceId: 'trace-003',
        },
        {
            id: '4',
            timestamp: new Date('2025-12-27T10:02:30'),
            level: 'debug',
            service: 'api-gateway',
            message: 'Cache miss for key: user-sessions',
            metadata: { key: 'user-sessions', ttl: 3600 },
            traceId: 'trace-004',
        },
        {
            id: '5',
            timestamp: new Date('2025-12-27T10:01:55'),
            level: 'info',
            service: 'notification-service',
            message: 'Email sent successfully',
            metadata: { recipient: 'user@example.com', template: 'welcome' },
            traceId: 'trace-005',
        },
        {
            id: '6',
            timestamp: new Date('2025-12-27T10:01:22'),
            level: 'fatal',
            service: 'database-proxy',
            message: 'Database connection pool exhausted',
            metadata: { maxConnections: 100, activeConnections: 100 },
            traceId: 'trace-006',
        },
    ];

    const filteredLogs = logs.filter((log) => {
        if (levelFilter !== 'all' && log.level !== levelFilter) return false;
        if (serviceFilter !== 'all' && log.service !== serviceFilter) return false;
        if (searchQuery && !log.message.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
    });

    const services = Array.from(new Set(logs.map((log) => log.service)));

    const getLevelColor = (level: LogLevel) => {
        const colors = {
            debug: 'text-gray-500',
            info: 'text-blue-600',
            warn: 'text-warning-600',
            error: 'text-danger-600',
            fatal: 'text-danger-700 font-bold',
        };
        return colors[level];
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Logs</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Monitor application logs in real-time
                    </p>
                </div>

                {/* Filters */}
                <Card>
                    <div className="space-y-4">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search logs..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-600 focus:outline-none"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex items-center gap-4">
                            <Filter className="w-5 h-5 text-gray-500" />
                            <div className="flex gap-4 flex-wrap">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Level</label>
                                    <select
                                        value={levelFilter}
                                        onChange={(e) => setLevelFilter(e.target.value)}
                                        className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                                    >
                                        <option value="all">All Levels</option>
                                        <option value="debug">Debug</option>
                                        <option value="info">Info</option>
                                        <option value="warn">Warning</option>
                                        <option value="error">Error</option>
                                        <option value="fatal">Fatal</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Service</label>
                                    <select
                                        value={serviceFilter}
                                        onChange={(e) => setServiceFilter(e.target.value)}
                                        className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                                    >
                                        <option value="all">All Services</option>
                                        {services.map((service) => (
                                            <option key={service} value={service}>
                                                {service}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Logs Viewer */}
                <Card title="Log Stream">
                    <div className="code-block max-h-[600px] overflow-y-auto space-y-1">
                        {filteredLogs.map((log) => (
                            <div
                                key={log.id}
                                className="py-2 px-3 hover:bg-gray-800 rounded border-l-2 border-transparent hover:border-primary-600"
                            >
                                <div className="flex items-start gap-4 font-mono text-xs">
                                    <span className="text-gray-500 whitespace-nowrap">
                                        {formatDate(log.timestamp)}
                                    </span>
                                    <span className={`uppercase font-semibold w-12 ${getLevelColor(log.level)}`}>
                                        {log.level}
                                    </span>
                                    <span className="text-primary-400 whitespace-nowrap">{log.service}</span>
                                    <span className="flex-1 text-gray-300">{log.message}</span>
                                </div>
                                {log.metadata && (
                                    <div className="mt-1 pl-4 text-xs text-gray-500 font-mono">
                                        {JSON.stringify(log.metadata)}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    {filteredLogs.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                            No logs match the current filters
                        </div>
                    )}
                </Card>
            </div>
        </DashboardLayout>
    );
}
