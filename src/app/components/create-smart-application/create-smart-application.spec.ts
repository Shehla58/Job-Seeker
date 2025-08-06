import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSmartApplication } from './create-smart-application';

describe('CreateSmartApplication', () => {
  let component: CreateSmartApplication;
  let fixture: ComponentFixture<CreateSmartApplication>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateSmartApplication]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateSmartApplication);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
