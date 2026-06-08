import { Component, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

const API = 'http://localhost:5000';

interface Tab {
  id: string;
  label: string;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private http = inject(HttpClient);

  tabs: Tab[] = [
    { id: 'auth', label: 'Auth' },
    { id: 'articles', label: 'Articles' },
    { id: 'users', label: 'Users' },
    { id: 'comments', label: 'Comments' },
  ];

  activeTab = 'auth';
  token = '';

  // Auth
  loginEmail = '';
  loginPassword = '';
  loginResponse: unknown = null;
  loginLoading = false;

  registerEmail = '';
  registerPassword = '';
  registerResponse: unknown = null;
  registerLoading = false;

  // Articles
  articlesResponse: unknown = null;
  articlesLoading = false;

  newArticleTitle = '';
  newArticleContent = '';
  newArticleImage = '';
  createArticleResponse: unknown = null;
  createArticleLoading = false;

  // Users
  usersResponse: unknown = null;
  usersLoading = false;

  newUserEmail = '';
  newUserPassword = '';
  createUserResponse: unknown = null;
  createUserLoading = false;

  // Comments
  commentArticleId: number | null = null;
  commentsResponse: unknown = null;
  commentsLoading = false;

  createCommentArticleId: number | null = null;
  createCommentContent = '';
  createCommentResponse: unknown = null;
  createCommentLoading = false;

  private get authHeaders(): HttpHeaders {
    return this.token
      ? new HttpHeaders({ Authorization: `Bearer ${this.token}` })
      : new HttpHeaders();
  }

  logout(): void {
    this.token = '';
  }

  login(): void {
    this.loginLoading = true;
    this.loginResponse = null;
    this.http
      .post(`${API}/auth/login`, { email: this.loginEmail, password: this.loginPassword })
      .subscribe({
        next: (res: any) => {
          this.loginResponse = res;
          if (res?.token) this.token = res.token;
          this.loginLoading = false;
        },
        error: (err) => {
          this.loginResponse = err.error ?? err.message;
          this.loginLoading = false;
        },
      });
  }

  register(): void {
    this.registerLoading = true;
    this.registerResponse = null;
    this.http
      .post(`${API}/auth/register`, { email: this.registerEmail, password: this.registerPassword })
      .subscribe({
        next: (res: any) => {
          this.registerResponse = res;
          if (res?.token) this.token = res.token;
          this.registerLoading = false;
        },
        error: (err) => {
          this.registerResponse = err.error ?? err.message;
          this.registerLoading = false;
        },
      });
  }

  getArticles(): void {
    this.articlesLoading = true;
    this.http.get(`${API}/articles`).subscribe({
      next: (res) => { this.articlesResponse = res; this.articlesLoading = false; },
      error: (err) => { this.articlesResponse = err.error ?? err.message; this.articlesLoading = false; },
    });
  }

  createArticle(): void {
    this.createArticleLoading = true;
    const body: any = { title: this.newArticleTitle, content: this.newArticleContent };
    if (this.newArticleImage) body.image = this.newArticleImage;
    this.http.post(`${API}/articles`, body, { headers: this.authHeaders }).subscribe({
      next: (res) => { this.createArticleResponse = res; this.createArticleLoading = false; },
      error: (err) => { this.createArticleResponse = err.error ?? err.message; this.createArticleLoading = false; },
    });
  }

  getUsers(): void {
    this.usersLoading = true;
    this.http.get(`${API}/users`, { headers: this.authHeaders }).subscribe({
      next: (res) => { this.usersResponse = res; this.usersLoading = false; },
      error: (err) => { this.usersResponse = err.error ?? err.message; this.usersLoading = false; },
    });
  }

  createUser(): void {
    this.createUserLoading = true;
    this.http.post(`${API}/users`, { email: this.newUserEmail, password: this.newUserPassword }).subscribe({
      next: (res) => { this.createUserResponse = res; this.createUserLoading = false; },
      error: (err) => { this.createUserResponse = err.error ?? err.message; this.createUserLoading = false; },
    });
  }

  getComments(): void {
    this.commentsLoading = true;
    this.http
      .get(`${API}/comments/${this.commentArticleId}`, { headers: this.authHeaders })
      .subscribe({
        next: (res) => { this.commentsResponse = res; this.commentsLoading = false; },
        error: (err) => { this.commentsResponse = err.error ?? err.message; this.commentsLoading = false; },
      });
  }

  createComment(): void {
    this.createCommentLoading = true;
    this.http
      .post(
        `${API}/comments/${this.createCommentArticleId}`,
        { content: this.createCommentContent },
        { headers: this.authHeaders },
      )
      .subscribe({
        next: (res) => { this.createCommentResponse = res; this.createCommentLoading = false; },
        error: (err) => { this.createCommentResponse = err.error ?? err.message; this.createCommentLoading = false; },
      });
  }

  json(val: unknown): string {
    return JSON.stringify(val, null, 2);
  }
}
