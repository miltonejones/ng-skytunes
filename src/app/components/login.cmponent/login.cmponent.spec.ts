import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginCmponent } from './login.cmponent';

describe('LoginCmponent', () => {
  let component: LoginCmponent;
  let fixture: ComponentFixture<LoginCmponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginCmponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginCmponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
