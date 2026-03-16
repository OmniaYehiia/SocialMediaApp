import { ProfileService } from './../../../Core/services/profile/profile.service';
import { Component, inject, Input } from '@angular/core';
import { initFlowbite } from 'flowbite/lib/esm/components';
import { Flowbite } from '../../../Core/services/flowbite/flowbite.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../Core/services/auth/auth.service';
import { Iprofile } from '../../../Core/models/Iprofile/iprofile.interface';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private readonly authService = inject(AuthService);
  private readonly profileService = inject(ProfileService);

  constructor(private flowbiteService: Flowbite) {}

  @Input() isLoggedIn: boolean = false;
  profileDetails!: Iprofile;

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((Flowbite) => {
      initFlowbite();
    });
    this.getProfileDetails();
  }

  signOut(): void {
    this.authService.signOut();
  }

  getProfileDetails() {
    this.profileService.getProfileDetails().subscribe({
      next: (res) => {
        if (res.success) {
          this.profileService.setProfile(res.data.user);
          this.profileDetails = res.data.user;
          console.log(res.data.user);
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
