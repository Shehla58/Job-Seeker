import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestComponent } from './request';

describe('Request', () => {
  let component: RequestComponent;
  let fixture: ComponentFixture<Request>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Request]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Request);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
