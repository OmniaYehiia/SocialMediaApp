import { Flowbite } from './../../../Core/services/flowbite/flowbite.service';
import { log } from 'node:console';
import { Component, inject, Input } from '@angular/core';
import { Ipost } from '../../../Core/models/Ipost/ipost.interface';
import { CommentsComponent } from '../comments/comments.component';
import { AllCommentsComponent } from '../all-comments/all-comments.component';
import { initFlowbite } from 'flowbite';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-single-post',
  imports: [CommentsComponent, AllCommentsComponent, RouterLink, DatePipe],
  templateUrl: './single-post.component.html',
  styleUrl: './single-post.component.css',
})
export class SinglePostComponent {
  @Input({ required: true }) post!: Ipost;
  commentsLoading: Record<string, boolean> = {};
  showComments: Record<string, boolean> = {};

  constructor(private flowbiteService: Flowbite) {}

  ngAfterViewInit(): void {
    this.flowbiteService.loadFlowbite((Flowbite) => {
      initFlowbite();
    });
  }

  openComments(postId: string) {
    this.commentsLoading[postId] = true;
    this.showComments[postId] = true;
  }

  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }
}
