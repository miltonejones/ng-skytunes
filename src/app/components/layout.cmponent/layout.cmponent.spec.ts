import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutCmponent } from './layout.cmponent';

describe('LayoutCmponent', () => {
  let component: LayoutCmponent;
  let fixture: ComponentFixture<LayoutCmponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayoutCmponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayoutCmponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
