export interface ApiResponse<T = unknown> {
  status?: { statusCode: string }
  payload?: T
}