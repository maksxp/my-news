import { Body, Controller, Get, Post, UsePipes, Request, UseGuards } from '@nestjs/common';
import { ArticlesService } from './articles.service';
import { Article } from './articles.model';
import { ValidationPipe } from '../pipes/validation.pipe';
import { CreateArticleDto } from './dto/create-article.dto';
import { RequiredRoles } from '../auth/roles-auth.decorator';
import { ROLES } from '../roles/roles.constants';
import { RolesGuard } from '../auth/roles.guard';

@Controller('articles')
export class ArticlesController {

  constructor(private articlesService: ArticlesService) {
  }

  @Get()
  getAllArticles(): Promise<Article[]> {
    return this.articlesService.getAllArticles();
  }

  @Post()
  @UsePipes(ValidationPipe)
  @RequiredRoles(ROLES.ADMIN, ROLES.USER)
  @UseGuards(RolesGuard)
  createArticle(@Body() dto: CreateArticleDto, @Request() req: Request): Promise<Article> {
    return this.articlesService.createArticle(dto, req);
  }
}
