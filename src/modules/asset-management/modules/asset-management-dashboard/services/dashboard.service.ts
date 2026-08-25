import { BaseResponse } from "@global/global.interface";
import { DashboardFilterRequest, IDashboardStats, IDashboardSummary, IPaginatedDocuments } from "../interfaces/dashboard.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getDashboardSummary = (
    body: DashboardFilterRequest
): Promise<BaseResponse<IDashboardSummary>> => httpClient("asset-registration/dashboard/summary", { method: "post", body });

export const getDashboardStats = (
    body: DashboardFilterRequest
): Promise<BaseResponse<IDashboardStats>> => httpClient("asset-registration/dashboard/stats", { method: "post", body });

export const getDashboardDocuments = (
    body: DashboardFilterRequest
): Promise<BaseResponse<IPaginatedDocuments>> => httpClient("asset-registration/dashboard/asset-documents", { method: "post", body });
