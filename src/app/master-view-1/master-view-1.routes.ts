import { Routes } from '@angular/router';

import { MasterView1Component } from './master-view-1.component';
import { ShoppingCartViewComponent } from './shopping-cart-view/shopping-cart-view.component';

export const routes: Routes = [
  { path: '', component: MasterView1Component, children: [
      { path: '', redirectTo: 'shopping-cart-view', pathMatch: 'full' },
      { path: 'shopping-cart-view', component: ShoppingCartViewComponent, data: { text: 'Shopping-Cart-View' } },
    ]
  },
];
