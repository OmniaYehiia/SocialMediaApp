import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { CommentsService } from '../../../Core/services/comments/comments.service';
import { Icomments } from '../../../Core/models/Icomments/icomments.interface';
import { FormControl, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-all-comments',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule, DatePipe],
  templateUrl: './all-comments.component.html',
  styleUrl: './all-comments.component.css',
})
export class AllCommentsComponent {
  private readonly commentsService = inject(CommentsService);
  @Input({ required: true }) postId!: string;
  commentList: Icomments[] = [];
  @Output() loadingChange = new EventEmitter<boolean>();
  isLoading = true;

  ngOnInit() {
    this.getPostComments(this.postId);
  }

  getPostComments(postId: any) {
    this.loadingChange.emit(true);

    this.commentsService.getPostComments(postId).subscribe({
      next: (res) => {
        if (res.success) {
          // console.log(res);
          this.commentList = res.data.comments;
          this.isLoading = false;
          this.loadingChange.emit(false);
        }
      },
      error: (err) => {
        console.log(err);
        this.isLoading = false;
        this.loadingChange.emit(false);
      },
    });
  }

  commentValue: FormControl = new FormControl(null);

  createComment(e: SubmitEvent) {
    e.preventDefault();
    if (this.commentValue.valid) {
      let formData = new FormData();
      formData.append('content', this.commentValue.value);
      this.commentsService.createComment(formData, this.postId).subscribe({
        next: (res) => {
          console.log(res);
          if (res.success) {
            this.commentValue.reset();
          }
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }
}
