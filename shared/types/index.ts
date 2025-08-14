// Shared types for Smart Home Assistant

export interface User {
  id: string;
  email: string;
  username: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Feature-specific types
export interface Userauthentication {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserauthenticationRequest {
  name: string;
  description: string;
}

export interface UpdateUserauthenticationRequest {
  name?: string;
  description?: string;
}

export interface Habittracking {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateHabittrackingRequest {
  name: string;
  description: string;
}

export interface UpdateHabittrackingRequest {
  name?: string;
  description?: string;
}

export interface Datavalidation {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDatavalidationRequest {
  name: string;
  description: string;
}

export interface UpdateDatavalidationRequest {
  name?: string;
  description?: string;
}

export interface Personaldashboard {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePersonaldashboardRequest {
  name: string;
  description: string;
}

export interface UpdatePersonaldashboardRequest {
  name?: string;
  description?: string;
}

export interface Apidocumentation {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateApidocumentationRequest {
  name: string;
  description: string;
}

export interface UpdateApidocumentationRequest {
  name?: string;
  description?: string;
}

export interface Ratelimiting {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateRatelimitingRequest {
  name: string;
  description: string;
}

export interface UpdateRatelimitingRequest {
  name?: string;
  description?: string;
}

export interface Errorhandling {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateErrorhandlingRequest {
  name: string;
  description: string;
}

export interface UpdateErrorhandlingRequest {
  name?: string;
  description?: string;
}

export interface Smartreminders {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateSmartremindersRequest {
  name: string;
  description: string;
}

export interface UpdateSmartremindersRequest {
  name?: string;
  description?: string;
}

export interface Monitoringdashboard {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateMonitoringdashboardRequest {
  name: string;
  description: string;
}

export interface UpdateMonitoringdashboardRequest {
  name?: string;
  description?: string;
}

export interface Wellnessintegration {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateWellnessintegrationRequest {
  name: string;
  description: string;
}

export interface UpdateWellnessintegrationRequest {
  name?: string;
  description?: string;
}
