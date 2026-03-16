import { isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { CreatePostComponent } from '../../shared/components/create-post/create-post.component';
import { SinglePostComponent } from '../../shared/components/single-post/single-post.component';
import { PostsService } from '../../Core/services/posts/posts.service';
import { get } from 'http';
import { Ipost } from '../../Core/models/Ipost/ipost.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CreatePostComponent, SinglePostComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  private readonly id = inject(PLATFORM_ID);
  private readonly postsService = inject(PostsService);

  postList: Ipost[] = [];

  ngOnInit(): void {
    this.getToken();
    this.getAllPosts();
  }

  getToken() {
    if (isPlatformBrowser(this.id)) {
      let token = localStorage.getItem('token');
      if (token) {
        let decodedToken = jwtDecode(token);
        // console.log(token);
        // console.log('details: ', decodedToken);
      }
    }
  }

  getAllPosts() {
    this.postsService.getAllPosts().subscribe({
      next: (res) => {
        // console.log(res);
        if (res.success) {
          this.postList = res.data.posts;
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
