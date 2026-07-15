import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HorizCardComponent } from './horiz-card.component';

describe('HorizCardComponent', () => {
  let component: HorizCardComponent;
  let fixture: ComponentFixture<HorizCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HorizCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HorizCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
