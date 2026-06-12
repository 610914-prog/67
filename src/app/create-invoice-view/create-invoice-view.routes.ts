import { Routes } from '@angular/router';

import { CreateInvoiceViewComponent } from './create-invoice-view.component';
import { AdminCreateInvoiceViewComponent } from './admin-create-invoice-view/admin-create-invoice-view.component';

export const routes: Routes = [
  { path: '', component: CreateInvoiceViewComponent, children: [
      { path: '', redirectTo: 'admin-create-invoice-view', pathMatch: 'full' },
      { path: 'admin-create-invoice-view', component: AdminCreateInvoiceViewComponent, data: { text: 'Admin-Create-Invoice-View' } },
    ]
  },
];
