import { cn } from '@/lib/utils';
import type {
    DeploymentStatus,
    ApplicationStatus,
    InfrastructureStatus,
    LogLevel,
} from '@/types';

type Status = DeploymentStatus | ApplicationStatus | InfrastructureStatus | LogLevel | string;

interface StatusBadgeProps {
    status: Status;
    className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
    const getStatusStyles = (status: Status) => {
        const statusLower = status.toLowerCase();

        // Success states
        if (['healthy', 'active', 'ready', 'success'].includes(statusLower)) {
            return 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-400';
        }

        // Error states
        if (['failed', 'error', 'fatal', 'rejected'].includes(statusLower)) {
            return 'bg-danger-100 text-danger-700 dark:bg-danger-900/30 dark:text-danger-400';
        }

        // Warning states
        if (['pending', 'deploying', 'warn', 'warning', 'provisioning', 'requested'].includes(statusLower)) {
            return 'bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-400';
        }

        // Info states
        if (['info', 'debug', 'approved', 'rolled-back'].includes(statusLower)) {
            return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
        }

        // Inactive states
        if (['inactive'].includes(statusLower)) {
            return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
        }

        // Default
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300';
    };

    return (
        <span
            className={cn(
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                getStatusStyles(status),
                className
            )}
        >
            <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current opacity-70" />
            {status}
        </span>
    );
}
