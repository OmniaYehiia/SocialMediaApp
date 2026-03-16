import { Component, inject, Input } from '@angular/core';
import { CommentsService } from '../../../Core/services/comments/comments.service';
import { Icomments } from '../../../Core/models/Icomments/icomments.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-comments',
  imports: [DatePipe],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.css',
})
export class CommentsComponent {
  private readonly commentsService = inject(CommentsService);
  @Input({ required: true }) postId!: string;
  commentList: Icomments[] = [];

  ngOnInit() {
    this.getFirstComments(this.postId);
  }

  getFirstComments(postId: any) {
    this.commentsService.getFirstComments(postId).subscribe({
      next: (res) => {
        if (res.success) {
          // console.log(res);
          this.commentList = res.data.comments;
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
