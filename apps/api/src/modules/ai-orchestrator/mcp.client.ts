import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { SSEClientTransport } from '@modelcontextprotocol/sdk/client/sse.js';
import { CallToolResultSchema } from '@modelcontextprotocol/sdk/types.js';

@Injectable()
export class McpClient {
  private client: Client;
  private readonly logger = new Logger(McpClient.name);

  constructor(private configService: ConfigService) {
    this.client = new Client(
      {
        name: 'polaris-api-client',
        version: '1.0.0',
      },
      {
        capabilities: {},
      }
    );
  }

  async execute(toolName: string, args: any, userId: string): Promise<any> {
    const url = this.configService.get<string>('MCP_SERVER_URL', 'http://localhost:3001/sse');
    const transport = new SSEClientTransport(new URL(url));

    try {
      await this.client.connect(transport);
      
      const result = await this.client.request(
        {
          method: 'tools/call',
          params: {
            name: toolName,
            arguments: { ...args, userId },
          },
        },
        CallToolResultSchema
      );

      if (result.isError) {
        throw new Error(`MCP Tool Error: ${JSON.stringify(result.content)}`);
      }

      return JSON.parse((result.content[0] as any).text);
    } catch (error) {
      this.logger.error(`MCP execution failed: ${error.message}`);
      throw error;
    } finally {
      // Note: In a high-throughput system, you might want to keep the transport open.
      // For now, we'll follow the loop structure and close after each call or keep a persistent connection.
    }
  }
}
