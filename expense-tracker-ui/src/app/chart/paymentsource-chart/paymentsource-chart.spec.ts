import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentsourceChart } from './paymentsource-chart';

describe('PaymentsourceChart', () => {
  let component: PaymentsourceChart;
  let fixture: ComponentFixture<PaymentsourceChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaymentsourceChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaymentsourceChart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
