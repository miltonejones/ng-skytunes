export interface DashItem {
  Type: string;
  ID: number;
  Name: string;
  imageLg: string;
  Caption: string;
  Thumbnail: string;
}

export interface ITrackItem {
  ID: number;
  Title: string;
  FileKey: string;
  albumImage: string;
  trackId: any;
  Genre: string;
  genreKey: any;
  albumFk: any;
  albumArtistFk: any;
  artistFk: number;
  discNumber: number;
  trackTime: any;
  trackNumber: number;
  FileSize: any;
  explicit: any;
  artistName: string;
  albumName: string;
  albumArtistName: string;
}

export interface IAlbumDetail {
  ID: number;
  Name: string;
  Thumbnail: string;
  artistFk: string;
  collectionId: number;
  artistName: string;
  TrackCount: number;
}

export interface IArtistDetail {
  ID: number;
  Name: string;
  Thumbnail: string;
  iArtistID: number;
  amgArtistID: number;
  imageLg: string;
  TrackCount: number;
}

export interface IMusicResponse {
  count: number;
  records: ITrackItem[];
}

export interface IAlbumDetailResponse {
  row: IAlbumDetail[];
  related: IMusicResponse;
}

export interface IArtistDetailResponse {
  row: IArtistDetail[];
  related: IMusicResponse;
}

export interface IArtistListResponse {
  count: number;
  records: IArtistDetail[];
}

export interface IAlbumListResponse {
  count: number;
  records: IAlbumDetail[];
}
