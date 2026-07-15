import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Announcer {
  http = inject(HttpClient);

  getAnnouncement(title?: string, artist?: string): Observable<any> {
    return this.http.post<any>(
      environment.ANNOUNCER_URL + '/deep',
      JSON.stringify({ artist, title })
    );
  }
}
