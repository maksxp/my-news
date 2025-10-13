import { Body, Controller, Get, Param, Post, Request, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RequiredRoles } from '../auth/roles-auth.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { ROLES } from '../roles/roles.constants';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { Comment } from './comments.model';
import { AuthGuard } from '../auth/auth.guard';

@Controller('comments')
export class CommentsController {

  constructor(
    private commentsService: CommentsService
  ) {
  }

  @ApiOperation({summary: 'Creating Comment'})
  @ApiResponse({status: 200, type: Comment})
  @RequiredRoles(ROLES.CUSTOMER)
  @UseGuards(RolesGuard)
  @Post('/:id')
  createComment(@Body() dto: CreateCommentDto, @Request() req: Request, @Param('id') id: number): Promise<Comment | null>{
    return this.commentsService.createComment(dto, req, id);
  }

  @ApiOperation({summary: 'Getting all comments to article'})
  @ApiResponse({status: 200, type: [Comment]})
  @RequiredRoles(ROLES.CUSTOMER)
  @UseGuards(RolesGuard, AuthGuard)
  @Get('/:id')
  getAllCommentsToArticle(@Param('id') id: number): Promise<Comment[]>{
    return this.commentsService.getAllCommentsToArticle(id);
  }

}
