import { Routes } from '@angular/router';
import { DashComponent } from './components/dash.component/dash.component';
import { LibraryComponent } from './components/library.component/library.component';
import { AlbumDetailComponent } from './components/album-detail.component/album-detail.component';
import { ArtistDetailComponent } from './components/artist-detail.component/artist-detail.component';
import { AlbumGridComponent } from './components/album-grid.component/album-grid.component';
import { ArtistGridComponent } from './components/artist-grid.component/artist-grid.component';
import { PlayListGridComponent } from './components/play-list-grid.component/play-list-grid.component';
import { PlayListDetailComponent } from './components/play-list-detail.component/play-list-detail.component';
import { TrackEditComponent } from './components/track-edit.component/track-edit.component';
import { SearchResultComponent } from './components/search-result.component/search-result.component';
import { LoginCmponent } from './components/login.cmponent/login.cmponent';
import { LayoutCmponent } from './components/layout.cmponent/layout.cmponent';
import { authGuard } from './auth-guard';
import { GenreGridCmponent } from './components/genre-grid.cmponent/genre-grid.cmponent';
import { GenreDetailCmponent } from './components/genre-detail.cmponent/genre-detail.cmponent';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginCmponent,
  },
  {
    path: '',
    component: LayoutCmponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dash',
        component: DashComponent,
      },
      {
        path: 'edit/:id',
        component: TrackEditComponent,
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
        path: 'search/:param',
        component: SearchResultComponent,
      },

      // album routes
      {
        path: 'album',
        component: AlbumGridComponent,
      },
      {
        path: 'album/list/:id',
        component: AlbumDetailComponent,
      },
      {
        path: 'album/grid',
        component: AlbumGridComponent,
      },
      {
        path: 'album/grid/:page',
        component: AlbumGridComponent,
      },

      // genre routes
      {
        path: 'genre',
        component: GenreGridCmponent,
      },
      {
        path: 'genre/list/:id',
        component: GenreDetailCmponent,
      },
      {
        path: 'genre/list/:id/:page',
        component: GenreDetailCmponent,
      },
      {
        path: 'genre/grid',
        component: GenreGridCmponent,
      },
      {
        path: 'genre/grid/:page',
        component: GenreGridCmponent,
      },

      // artist routes
      {
        path: 'artist',
        component: ArtistGridComponent,
      },
      {
        path: 'artist/grid',
        component: ArtistGridComponent,
      },
      {
        path: 'artist/grid/:page',
        component: ArtistGridComponent,
      },
      {
        path: 'artist/grid/:page/:sort',
        component: ArtistGridComponent,
      },
      {
        path: 'artist/list/:id',
        component: ArtistDetailComponent,
      },

      // playlist routes
      {
        path: 'playlist',
        component: PlayListGridComponent,
      },
      {
        path: 'playlist/grid',
        component: PlayListGridComponent,
      },
      {
        path: 'playlist/list/:id',
        component: PlayListDetailComponent,
      },
    ],
  },
];
