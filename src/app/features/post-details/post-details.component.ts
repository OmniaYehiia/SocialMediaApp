import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PostsService } from '../../Core/services/posts/posts.service';
import { Ipost } from '../../Core/models/Ipost/ipost.interface';
import { CommentsComponent } from '../../shared/components/comments/comments.component';
import { AllCommentsComponent } from '../../shared/components/all-comments/all-comments.component';
import { SinglePostComponent } from '../../shared/components/single-post/single-post.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-post-details',
  imports: [CommentsComponent, AllCommentsComponent, RouterLink, SinglePostComponent, DatePipe],
  templateUrl: './post-details.component.html',
  styleUrl: './post-details.component.css',
})
export class PostDetailsComponent {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly postsService = inject(PostsService);
  postId: string | null = '';
  post!: Ipost;
  isLoading: boolean = true;
  commentsLoading: Record<string, boolean> = {};
  showComments: Record<string, boolean> = {};

  ngOnInit(): void {
    this.getIdFromUrl();
  }

  getIdFromUrl() {
    this.activatedRoute.paramMap.subscribe((url) => {
      if (url.get('id')) {
        this.postId = url.get('id');
        this.getPostDetails();
      }
    });
  }

  getPostDetails() {
    this.postsService.getSingelPost(this.postId).subscribe({
      next: (res) => {
        console.log(res);
        this.post = res.data.post;
        this.isLoading = false;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  openComments(postId: string) {
    this.commentsLoading[postId] = true;
    this.showComments[postId] = true;
  }
}
