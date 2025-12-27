'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { formatCurrency } from '@/lib/utils';
import type { CostBreakdown } from '@/types';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function CostsPage() {
    // Mock data
    const currentMonth = 12450;
    const lastMonth = 11500;
    const trend = ((currentMonth - lastMonth) / lastMonth) * 100;

    const costsByService: CostBreakdown[] = [
        { service: 'Compute (EC2)', amount: 6800, currency: 'USD', period: 'December 2025' },
        { service: 'Database (RDS)', amount: 2200, currency: 'USD', period: 'December 2025' },
        { service: 'Storage (S3)', amount: 2100, currency: 'USD', period: 'December 2025' },
        { service: 'Networking', amount: 1350, currency: 'USD', period: 'December 2025' },
    ];

    const monthlyTrend = [
        { month: 'Jul', amount: 9500 },
        { month: 'Aug', amount: 10200 },
        { month: 'Sep', amount: 9800 },
        { month: 'Oct', amount: 10500 },
        { month: 'Nov', amount: 11500 },
        { month: 'Dec', amount: 12450 },
    ];

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Cost Management</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Track and analyze infrastructure costs
                    </p>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card>
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Current Month</p>
                            <p className="text-3xl font-bold mt-2">{formatCurrency(currentMonth)}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <TrendingUp className="w-4 h-4 text-warning-600" />
                                <span className="text-sm text-warning-600">+{trend.toFixed(1)}% from last month</span>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Last Month</p>
                            <p className="text-3xl font-bold mt-2">{formatCurrency(lastMonth)}</p>
                            <p className="text-sm text-gray-500 mt-2">November 2025</p>
                        </div>
                    </Card>

                    <Card>
                        <div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Projected (Next Month)</p>
                            <p className="text-3xl font-bold mt-2">
                                {formatCurrency(Math.round(currentMonth * 1.05))}
                            </p>
                            <p className="text-sm text-gray-500 mt-2">Based on current trend</p>
                        </div>
                    </Card>
                </div>

                {/* Cost by Service */}
                <Card title="Cost Breakdown by Service">
                    <div className="space-y-4">
                        {costsByService.map((item) => (
                            <div key={item.service}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">{item.service}</span>
                                    <span className="font-semibold">{formatCurrency(item.amount)}</span>
                                </div>
                                <div className="relative">
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                                        <div
                                            className="bg-primary-600 h-3 rounded-full transition-all"
                                            style={{
                                                width: `${(item.amount / currentMonth) * 100}%`,
                                            }}
                                        />
                                    </div>
                                    <span className="absolute right-0 top-4 text-xs text-gray-500">
                                        {((item.amount / currentMonth) * 100).toFixed(1)}%
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Monthly Trend */}
                <Card title="6-Month Spending Trend">
                    <div className="h-64 flex items-end justify-between gap-2">
                        {monthlyTrend.map((item, index) => (
                            <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                                <div className="text-xs font-medium">
                                    {formatCurrency(item.amount / 1000)}k
                                </div>
                                <div
                                    className="w-full bg-primary-600 rounded-t transition-all hover:bg-primary-700"
                                    style={{
                                        height: `${(item.amount / Math.max(...monthlyTrend.map((m) => m.amount))) * 100}%`,
                                    }}
                                />
                                <div className="text-xs text-gray-600 dark:text-gray-400">{item.month}</div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Cost Optimization Recommendations */}
                <Card title="Cost Optimization Recommendations">
                    <div className="space-y-3">
                        {[
                            {
                                title: 'Unused EC2 Instances',
                                description: '3 instances running with <5% CPU usage for 7+ days',
                                savings: 'Save $450/month',
                            },
                            {
                                title: 'Unattached EBS Volumes',
                                description: '12 volumes not attached to any instance',
                                savings: 'Save $120/month',
                            },
                            {
                                title: 'Old S3 Objects',
                                description: 'Move 500GB of data to Glacier storage class',
                                savings: 'Save $200/month',
                            },
                        ].map((recommendation, i) => (
                            <div
                                key={i}
                                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-600 transition-colors"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <h4 className="font-medium">{recommendation.title}</h4>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                            {recommendation.description}
                                        </p>
                                    </div>
                                    <span className="text-sm font-semibold text-success-600">
                                        {recommendation.savings}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </DashboardLayout>
    );
}
