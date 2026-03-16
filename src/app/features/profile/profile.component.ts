import { Ipost } from '../../Core/models/Ipost/ipost.interface';
import { Iprofile } from '../../Core/models/Iprofile/iprofile.interface';
import { PostsService } from '../../Core/services/posts/posts.service';
import { ProfileService } from './../../Core/services/profile/profile.service';
import { Component, inject } from '@angular/core';

import { SinglePostComponent } from '../../shared/components/single-post/single-post.component';

@Component({
  selector: 'app-profile',
  imports: [SinglePostComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {
  private readonly profileService = inject(ProfileService);
  private readonly postsService = inject(PostsService);
  profileDetails!: Iprofile;
  posts: Ipost[] = [];

  ngOnInit() {
    this.getProfileData();
  }

  getProfileData() {
    this.profileService.profile$.subscribe({
      next: (res) => {
        if (res) {
          this.profileDetails = res;
          console.log(this.profileDetails);
          this.getUserPosts();
        }
      },
    });
  }

  getUserPosts() {
    this.postsService.getUserPosts(this.profileDetails.id).subscribe({
      next: (res) => {
        this.posts = res.data.posts;
        console.log(this.posts);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
