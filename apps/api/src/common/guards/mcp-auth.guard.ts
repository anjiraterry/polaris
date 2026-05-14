import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class McpAuthGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const secret = request.headers['x-mcp-secret'];
    const userId = request.headers['x-user-id'];

    if (!secret || secret !== this.configService.get<string>('MCP_SHARED_SECRET')) {
      throw new UnauthorizedException('Invalid or missing MCP secret');
    }

    if (!userId) {
      throw new UnauthorizedException('Missing x-user-id header');
    }

    // Attach user to request so that standard controllers can access req.user.id
    request.user = { id: userId };
    return true;
  }
}
