import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DashItem } from './models/interfaces/structures';
import { TuneService } from './services/tune.service';
import { PlayerService } from './services/player.service';
import { environment } from '../environments/environment';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, tap } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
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
    this.getAllDashItems();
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

  getAllDashItems() {
    this.tuneService.getAllDashItems().subscribe((res: DashItem[]) => {
      const albums = res.filter((f) => f.Type == 'album').slice(0, 20);
      const artists = res.filter((f) => f.Type == 'artist').slice(0, 20);
      this.dashItemList.set(res);
      this.dashItemAlbums.set(albums);
      this.dashItemArtists.set(artists);
      this.dashItemJSON.set(JSON.stringify(res));
    });
  }
}
