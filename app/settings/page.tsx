'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useSession } from 'next-auth/react';
import { useState } from 'react';
import { Save } from 'lucide-react';

export default function SettingsPage() {
    const { data: session } = useSession();
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        setSaving(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setSaving(false);
    };

    return (
        <DashboardLayout>
            <div className="space-y-6 max-w-4xl">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Settings</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">
                        Manage your account and platform preferences
                    </p>
                </div>

                {/* User Profile */}
                <Card title="Profile Information">
                    <div className="space-y-4">
                        <Input
                            label="Full Name"
                            defaultValue={session?.user?.name || ''}
                            placeholder="John Doe"
                        />
                        <Input
                            label="Email"
                            type="email"
                            defaultValue={session?.user?.email || ''}
                            placeholder="john.doe@company.com"
                            disabled
                        />
                        <div>
                            <label className="block text-sm font-medium mb-1">Role</label>
                            <input
                                type="text"
                                value={session?.user?.role || 'developer'}
                                disabled
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-700 capitalize"
                            />
                            <p className="text-xs text-gray-500 mt-1">Contact your admin to change your role</p>
                        </div>
                    </div>
                </Card>

                {/* Notification Preferences */}
                <Card title="Notification Preferences">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Email Notifications</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Receive notifications via email
                                </p>
                            </div>
                            <input type="checkbox" defaultChecked className="w-4 h-4" />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Deployment Notifications</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Get notified about deployment status changes
                                </p>
                            </div>
                            <input type="checkbox" defaultChecked className="w-4 h-4" />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Infrastructure Requests</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Get notified when infrastructure requests need approval
                                </p>
                            </div>
                            <input type="checkbox" defaultChecked className="w-4 h-4" />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Cost Alerts</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Receive alerts when costs exceed budgets
                                </p>
                            </div>
                            <input type="checkbox" defaultChecked className="w-4 h-4" />
                        </div>
                    </div>
                </Card>

                {/* Platform Preferences */}
                <Card title="Platform Preferences">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Default Environment</label>
                            <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                                <option>Development</option>
                                <option>Staging</option>
                                <option>Production</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Timezone</label>
                            <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
                                <option>UTC</option>
                                <option>America/New_York</option>
                                <option>Europe/London</option>
                                <option>Asia/Kolkata</option>
                                <option>Pacific/Auckland</option>
                            </select>
                        </div>
                    </div>
                </Card>

                {/* API Keys */}
                <Card title="API Keys">
                    <div className="space-y-4">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Generate API keys to interact with the platform programmatically
                        </p>
                        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">Personal Access Token</p>
                                    <p className="text-xs text-gray-500 mt-1">Created 30 days ago • Last used 2 hours ago</p>
                                </div>
                                <Button variant="danger" size="sm">
                                    Revoke
                                </Button>
                            </div>
                        </div>
                        <Button variant="outline">
                            Generate New API Key
                        </Button>
                    </div>
                </Card>

                {/* Save Button */}
                <div className="flex justify-end">
                    <Button onClick={handleSave} isLoading={saving}>
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                    </Button>
                </div>
            </div>
        </DashboardLayout>
    );
}
