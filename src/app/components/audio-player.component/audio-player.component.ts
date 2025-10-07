import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnDestroy,
  OnInit,
  signal,
  effect,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ITrackItem } from '../../models/interfaces/structures';

@Component({
  selector: 'app-audio-player',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './audio-player.component.html',
  styleUrl: './audio-player.component.scss',
})
export class AudioPlayerComponent implements OnInit, OnDestroy, OnChanges {
  @Input() audioUrl: string | null = null;
  @Output() trackEnded = new EventEmitter<void>();
  @Input() currentTrack: ITrackItem | null = null;

  private audio: HTMLAudioElement | null = null;

  isPlaying = signal<boolean>(false);
  currentTime = signal<number>(0);
  duration = signal<number>(0);
  progress = signal<number>(0);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['audioUrl'] && !changes['audioUrl'].firstChange) {
      const newUrl = changes['audioUrl'].currentValue;
      if (newUrl && this.audio) {
        this.loadAudio(newUrl);
      }
    }
  }

  ngOnInit(): void {
    this.audio = new Audio();
    this.setupEventListeners();

    if (this.audioUrl) {
      this.loadAudio(this.audioUrl);
    }
  }

  ngOnDestroy(): void {
    this.cleanup();
  }

  private setupEventListeners(): void {
    if (!this.audio) return;

    this.audio.addEventListener('loadedmetadata', () => {
      this.duration.set(this.audio?.duration || 0);
    });

    this.audio.addEventListener('timeupdate', () => {
      const current = this.audio?.currentTime || 0;
      const total = this.audio?.duration || 0;

      this.currentTime.set(current);
      this.progress.set(total > 0 ? (current / total) * 100 : 0);
    });

    this.audio.addEventListener('play', () => {
      this.isPlaying.set(true);
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying.set(false);
    });

    this.audio.addEventListener('ended', () => {
      this.isPlaying.set(false);
      this.currentTime.set(0);
      this.progress.set(0);
      this.trackEnded.emit();
    });
  }

  private loadAudio(url: string): void {
    if (!this.audio) return;

    this.audio.src = url;
    this.audio.load();
    this.play();
  }

  play(): void {
    this.audio?.play();
  }

  pause(): void {
    this.audio?.pause();
  }

  togglePlayPause(): void {
    if (this.isPlaying()) {
      this.pause();
    } else {
      this.play();
    }
  }

  seek(event: Event): void {
    const input = event.target as HTMLInputElement;
    const seekTime = (parseFloat(input.value) / 100) * this.duration();
    if (this.audio) {
      this.audio.currentTime = seekTime;
    }
  }

  formatTime(seconds: number): string {
    if (!seconds || seconds < 0) return '0:00';

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  private cleanup(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
  }
}
