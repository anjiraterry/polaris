import { Controller, Post, Body, Get } from '@nestjs/common';
import { WaitlistService } from './waitlist.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Waitlist')
@Controller('waitlist')
export class WaitlistController {
  constructor(private readonly waitlistService: WaitlistService) {}

  @Get('count')
  @ApiOperation({ summary: 'Get count of waitlist registrants' })
  async getCount() {
    return this.waitlistService.getCount();
  }

  @Post()
  @ApiOperation({ summary: 'Join waitlist or retrieve existing waitlist position' })
  async register(
    @Body() body: { email: string; name?: string; motivationStyle?: string; referredBy?: string }
  ) {
    return this.waitlistService.register(body);
  }
}
