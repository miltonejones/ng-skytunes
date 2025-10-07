import { Routes } from '@angular/router';
import { DashComponent } from './components/dash.component/dash.component';
import { LibraryComponent } from './components/library.component/library.component';
import { AlbumDetailComponent } from './components/album-detail.component/album-detail.component';
import { ArtistDetailComponent } from './components/artist-detail.component/artist-detail.component';
import { AlbumGridComponent } from './components/album-grid.component/album-grid.component';
import { ArtistGridComponent } from './components/artist-grid.component/artist-grid.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dash',
    pathMatch: 'full',
  },
  {
    path: 'dash',
    component: DashComponent,
  },
  {
    path: 'library',
    component: LibraryComponent,
  },
  {
    path: 'library/:page',
    component: LibraryComponent,
  },
  {
    path: 'album/:id',
    component: AlbumDetailComponent,
  },
  {
    path: 'albums',
    component: AlbumGridComponent,
  },
  {
    path: 'albums/:page',
    component: AlbumGridComponent,
  },
  {
    path: 'artists',
    component: ArtistGridComponent,
  },
  {
    path: 'artists/:page',
    component: ArtistGridComponent,
  },
  {
    path: 'artist/:id',
    component: ArtistDetailComponent,
  },
];
