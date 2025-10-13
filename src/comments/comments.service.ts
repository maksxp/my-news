import { Injectable, Request } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { Comment } from './comments.model';
import { InjectModel } from '@nestjs/sequelize';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as process from 'process';
import { Article } from '../articles/articles.model';

@Injectable()
export class CommentsService {

  constructor(
    @InjectModel(Comment)
    private commentModel: typeof Comment,
    @InjectModel(Article)
    private articleModel: typeof Article,
    private jwtService: JwtService,
    private usersService: UsersService
  ) {
  }

  async createComment(dto: CreateCommentDto, req: Request, articleId: number): Promise<Comment> {
    const authHeader = req.headers['authorization'];
    const token = authHeader.split(' ')[1];
    const verifiedToken = this.jwtService.verify(token, { secret: process.env.SECRET });
    const user = await this.usersService.getUserByEmail(verifiedToken.email);
    const commentData = {
      ...dto,
      userId: user?.id,
      articleId
    };
    return await this.commentModel.create(commentData);
  }

  async getAllCommentsToArticle(articleId: number): Promise<Comment[]> {
    try {
      const article = await this.articleModel.findOne({
        where: { id: articleId },
        include: {
          model: Comment,
          required: false,
        },
      });

      if (!article) {
        throw new Error('Article not found');
      }
      console.log('CCC 1 ', article);
      console.log('CCC 2 ', article.get({ plain: true }).comments);
      return article.get({ plain: true }).comments;
    } catch (error) {
      console.error('Error fetching comments:', error);
      throw new Error('Failed to fetch comments');
    }
  }
}
