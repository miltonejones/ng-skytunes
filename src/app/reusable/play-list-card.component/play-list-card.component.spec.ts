import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayListCardComponent } from './play-list-card.component';

describe('PlayListCardComponent', () => {
  let component: PlayListCardComponent;
  let fixture: ComponentFixture<PlayListCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayListCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlayListCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
