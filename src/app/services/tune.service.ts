import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  DashItem,
  IAlbumDetailResponse,
  IAlbumListResponse,
  IArtistDetailResponse,
  IArtistListResponse,
  IMusicResponse,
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

  getArtistPage(pageNum: number): Observable<IArtistListResponse> {
    return this.http.get<IArtistListResponse>(
      environment.API_URL + `request/Name/ASC/${pageNum}/artist`
    );
  }
  getAlbumPage(pageNum: number): Observable<IAlbumListResponse> {
    return this.http.get<IAlbumListResponse>(
      environment.API_URL + `request/Name/ASC/${pageNum}/album`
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
}
