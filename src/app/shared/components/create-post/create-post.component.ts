import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PostsService } from '../../../Core/services/posts/posts.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-create-post',
  imports: [ReactiveFormsModule],
  templateUrl: './create-post.component.html',
  styleUrl: './create-post.component.css',
})
export class CreatePostComponent {
  private readonly postsService = inject(PostsService);
  private readonly fb = inject(FormBuilder);
  isLoading: boolean = false;
  uploadedFile: File | null = null;
  imagePreview: string | null = null;

  postForm: FormGroup = this.fb.group({
    content: [''],
  });

  prepareUploadedFile(e: Event) {
    let input = e.target as HTMLInputElement;
    if (input) {
      if (input.files && input.files.length > 0) {
        this.uploadedFile = input.files[0];
        const reader = new FileReader();
        reader.onload = () => {
          this.imagePreview = reader.result as string;
        };
        reader.readAsDataURL(this.uploadedFile);
      }
    }
  }

  createPost(e: SubmitEvent) {
    this.isLoading = true;
    let formData = new FormData();
    let content = this.postForm.get('content')?.value;
    // console.log(content, this.uploadedFile);

    formData.append('body', content);
    formData.append('image', this.uploadedFile as Blob);

    this.postsService
      .createPost(formData)
      .pipe(finalize(() => this.postForm.reset()))
      .subscribe({
        next: (res) => {
          console.log(res);
          this.isLoading = false;
        },
        error: (err) => {
          console.log(err);
          this.isLoading = false;
        },
      });

    this.postForm.reset();
    this.uploadedFile = null;
  }
}
