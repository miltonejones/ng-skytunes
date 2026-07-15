import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import {
  DashItem,
  IAlbumDetailResponse,
  IAlbumListResponse,
  IArtistDetailResponse,
  IArtistListResponse,
  IGenreListResponse,
  IGenreResponse,
  IMusicResponse,
  IPlaylistDetailResponse,
  IPlaylistItem,
  IPlaylistResponse,
  ITrackItem,
  ItunesResponse,
} from '../models/interfaces/structures';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class TuneService {
  http = inject(HttpClient);

  getAllDashItems(): Observable<DashItem[]> {
    return this.http.get<DashItem[]>(environment.API_URL + '/dash');
  }

  getLibraryPage(pageNum: number): Observable<IMusicResponse> {
    return this.http.get<IMusicResponse>(environment.API_URL + `/request/ID/DESC/${pageNum}/music`);
  }

  getArtistPage(pageNum: number, sortBy: string = 'Name'): Observable<IArtistListResponse> {
    return this.http.get<IArtistListResponse>(
      environment.API_URL + `request/${sortBy}/ASC/${pageNum}/artist`
    );
  }

  getAlbumPage(pageNum: number): Observable<IAlbumListResponse> {
    return this.http.get<IAlbumListResponse>(
      environment.API_URL + `request/Name/ASC/${pageNum}/album`
    );
  }

  getGenrePage(pageNum: number): Observable<IGenreListResponse> {
    return this.http.get<IGenreListResponse>(
      environment.API_URL + `request/Genre/ASC/${pageNum}/genre`
    );
  }

  getGenreDetail(genre: string, page: number): Observable<IGenreResponse> {
    const genreName = genre.replace(/\s+/g, '%20');
    return this.http.get<IGenreResponse>(
      environment.API_URL + `request/artistName/ASC/${page}/genre/${genreName}`
    );
  }

  getPlaylists(): Observable<IPlaylistResponse> {
    return this.http.get<IPlaylistResponse>(environment.API_URL + `request/ID/DESC/1/playlist`);
  }

  getgetPlaylistDetail(id: string): Observable<IPlaylistDetailResponse> {
    return this.http.get<IPlaylistDetailResponse>(
      environment.API_URL + `request/trackNumber/DESC/1/playlist/${id}`
    );
  }

  getAllRelatedStringsFromPlaylists(): Observable<string[]> {
    return this.getPlaylists().pipe(
      map((response) => {
        const allRelated: string[] = [];
        response.records.forEach((playlistItem) => {
          // 'related' is an array of strings in IPlaylistItem
          if (playlistItem.related) {
            allRelated.push(...playlistItem.related);
          }
        });
        console.log({ allRelated });
        return allRelated;
      })
    );
  }

  getAlbumDetail(id: number): Observable<IAlbumDetailResponse> {
    return this.http.get<IAlbumDetailResponse>(
      environment.API_URL + `request/discNumber,trackNumber/ASC/1/album/${id}`
    );
  }

  getArtistDetail(id: number): Observable<IArtistDetailResponse> {
    return this.http.get<IArtistDetailResponse>(
      environment.API_URL + `request/albumFk,%20discNumber,%20trackNumber/ASC/1/artist/${id}`
    );
  }

  getAlbumorArtistId(type: string, name: string, image: string): Observable<any> {
    const body = { type, name, image };
    return this.http.put<any>(environment.API_URL + '/find', body);
  }

  getAppleLookup(searchTerm: string): Observable<ItunesResponse> {
    return this.http.get<ItunesResponse>(environment.API_URL + `apple/${searchTerm}`);
  }

  getSearchResults(searchType: string, searchParam: string): Observable<any> {
    return this.http.get<any>(environment.API_URL + `search/1/${searchType}/${searchParam}`);
  }

  updateTable(track: any): Observable<any> {
    return this.http.put<ITrackItem>(environment.API_URL + 'update/s3Music', track);
  }

  savePlaylist(list: any): Observable<any> {
    return this.http.put<any>(environment.API_URL + '/playlist', list);
  }
}
