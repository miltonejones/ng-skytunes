import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AudioPlayerComponent } from '../audio-player.component/audio-player.component';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DrawerComponent } from '../../reusable/drawer.component/drawer.component';
import { DashItem } from '../../models/interfaces/structures';
import { environment } from '../../../environments/environment.development';
import { PlayerService } from '../../services/player.service';
import { TuneService } from '../../services/tune.service';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-layout.cmponent',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    AudioPlayerComponent,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
    DrawerComponent,
  ],
  templateUrl: './layout.cmponent.html',
  styleUrl: './layout.cmponent.scss',
})
export class LayoutCmponent {
  protected readonly title = signal('Skytunes');
  dashItemList = signal<DashItem[]>([]);
  dashItemAlbums = signal<DashItem[]>([]);
  dashItemArtists = signal<DashItem[]>([]);
  logoURL = environment.DEFAULT_ALBUM_IMAGE;
  searchQuery = signal('');
  drawerOpen = signal(false);
  fb = inject(FormBuilder);
  searchForm!: FormGroup;
  private router = inject(Router);

  playerService = inject(PlayerService);

  dashItemJSON = signal('Loading');

  tuneService = inject(TuneService);

  onDrawerToggle() {
    this.drawerOpen.set(!this.drawerOpen());
  }

  initializeForm() {
    this.searchForm = this.fb.group({
      searchQuery: [''],
    });
    this.execSearch();
  }

  onLogOff() {
    localStorage.removeItem('loggedIn');
    this.router.navigateByUrl('/login');
  }

  execSearch() {
    this.searchForm
      .get('searchQuery')!
      .valueChanges.pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((data) => {
        console.log(data);
        this.router.navigate(['search', data]);
      });
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  onTrackStopped() {
    this.playerService.clearTrack();
  }

  onTrackEnded() {
    this.playerService.nextTrack();
  }

  onTrackBack() {
    this.playerService.previousTrack();
  }
}
