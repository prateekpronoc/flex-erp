import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaymentPendingRoutingModule } from './payment-pending-routing.module';
import { PaymentPendingComponent } from './payment-pending.component';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', component: PaymentPendingComponent }
];

@NgModule({
  declarations: [
    PaymentPendingComponent
  ],
  imports: [
    CommonModule,
    PaymentPendingRoutingModule,
    RouterModule.forChild(routes)
  ]
})
export class PaymentPendingModule { }
