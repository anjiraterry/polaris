import axios, { AxiosInstance } from 'axios';

export class PolarisApiClient {
  private axiosInstance: AxiosInstance;

  constructor(private baseUrl: string, private sharedSecret: string) {
    this.axiosInstance = axios.create({
      baseURL: baseUrl,
    });
  }

  private getHeaders(userId: string) {
    return {
      'x-mcp-secret': this.sharedSecret,
      'x-user-id': userId,
    };
  }

  async get(url: string, params: any = {}, userId: string) {
    const response = await this.axiosInstance.get(url, {
      params,
      headers: this.getHeaders(userId),
    });
    return response.data;
  }

  async post(url: string, data: any, userId: string) {
    const response = await this.axiosInstance.post(url, data, {
      headers: this.getHeaders(userId),
    });
    return response.data;
  }

  async patch(url: string, data: any, userId: string) {
    const response = await this.axiosInstance.patch(url, data, {
      headers: this.getHeaders(userId),
    });
    return response.data;
  }

  async delete(url: string, userId: string) {
    const response = await this.axiosInstance.delete(url, {
      headers: this.getHeaders(userId),
    });
    return response.data;
  }
}
