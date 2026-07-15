import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaylistEditCmponent } from './playlist-edit.cmponent';

describe('PlaylistEditCmponent', () => {
  let component: PlaylistEditCmponent;
  let fixture: ComponentFixture<PlaylistEditCmponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlaylistEditCmponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlaylistEditCmponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
