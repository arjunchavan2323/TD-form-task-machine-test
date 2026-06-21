import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ECommerceFormComponent } from './e-commerce-form.component';

describe('ECommerceFormComponent', () => {
  let component: ECommerceFormComponent;
  let fixture: ComponentFixture<ECommerceFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ECommerceFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ECommerceFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
