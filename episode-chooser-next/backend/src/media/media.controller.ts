import { Controller, Get, Inject, Query } from '@nestjs/common'
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger'
import { MediaService } from './media.service'
@ApiBearerAuth()
@ApiTags('media')
@Controller('media')
export class MediaController {
  constructor(@Inject(MediaService) private readonly media: MediaService) {}
  @Get('steam') steam(@Query('term') term: string) {
    return this.media.steam(term)
  }
  @Get('playlist') playlist(@Query('id') id: string) {
    return this.media.playlist(id)
  }
}
