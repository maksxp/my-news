import { Injectable, Request } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Article } from './articles.model';
import { CreateArticleDto } from './dto/create-article.dto';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class ArticlesService {

  constructor(
    @InjectModel(Article)
    private articleModel: typeof Article,
    private jwtService: JwtService,
    private usersService: UsersService
  ) {}

  async getAllArticles(): Promise<Article[]> {
    return await this.articleModel.findAll();
  }

  async createArticle(dto: CreateArticleDto, req: Request): Promise<Article> {
    const authHeader = req.headers['authorization'];
    const token = authHeader.split(' ')[1];
    const verifiedToken = this.jwtService.verify(token);
    const user = await this.usersService.getUserByEmail(verifiedToken.email);
    const articleData = {
      ...dto,
      userId: user?.id,
    };
    return await this.articleModel.create(articleData);
  }
}
