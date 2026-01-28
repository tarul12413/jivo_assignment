import { apiClient } from './api';
import type { HealthPackage, DiagnosticTest, ApiResponse, PaginatedResponse } from '@/types';
import { diagnosticCategories, labStats } from '@/data';

class HealthService {
    async getDiagnosticCategories(): Promise<ApiResponse<DiagnosticTest[]>> {
        return {
            data: diagnosticCategories,
            success: true,
        };
    }

    async getHealthPackages(params?: {
        category?: string;
        page?: number;
        pageSize?: number;
    }): Promise<ApiResponse<PaginatedResponse<HealthPackage>>> {
        return {
            data: {
                data: [],
                total: 0,
                page: params?.page || 1,
                pageSize: params?.pageSize || 10,
                hasMore: false,
            },
            success: true,
        };
    }

    async getLabStats() {
        return {
            data: labStats,
            success: true,
        };
    }

    async search(query: string): Promise<ApiResponse<{
        packages: HealthPackage[];
        tests: DiagnosticTest[];
    }>> {
        return {
            data: { packages: [], tests: [] },
            success: true,
        };
    }

    async bookPackage(packageId: string, details: {
        date: string;
        timeSlot: string;
        address?: string;
    }): Promise<ApiResponse<{ bookingId: string }>> {
        return apiClient.post('/bookings', { packageId, ...details });
    }
}

export const healthService = new HealthService();
