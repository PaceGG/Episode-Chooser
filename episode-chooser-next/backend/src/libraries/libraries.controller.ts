import { Body, Controller, Delete, Get, Param, Post, Query, Inject } from '@nestjs/common'
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger'
import { CurrentUser } from '../auth/auth.guard'
import type { User } from '../auth/auth.guard'
import { LibrariesService } from './libraries.service'

@ApiTags('libraries')
@ApiBearerAuth()
@Controller('libraries')
export class LibrariesController {
  constructor(@Inject(LibrariesService) private readonly libraries: LibrariesService) {}
  @Get() list(@CurrentUser() user: User) {
    return this.libraries.list(user)
  }
  @Get('mine/members') members(@CurrentUser() user: User) {
    return this.libraries.members(user)
  }
  @Post('mine/members') invite(@CurrentUser() user: User, @Body() input: unknown) {
    return this.libraries.invite(user, input)
  }
  @Delete('mine/members/:uid') remove(@CurrentUser() user: User, @Param('uid') uid: string) {
    return this.libraries.remove(user, uid)
  }
  @Get(':owner/entries') snapshot(
    @CurrentUser() user: User,
    @Param('owner') owner: string,
    @Query('since') since?: string,
  ) {
    return this.libraries.snapshot(user, owner, since)
  }
  @Post(':owner/entries') save(
    @CurrentUser() user: User,
    @Param('owner') owner: string,
    @Body() input: unknown,
  ) {
    return this.libraries.save(user, owner, input)
  }
}
