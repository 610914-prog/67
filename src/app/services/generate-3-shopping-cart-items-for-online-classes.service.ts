import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ShoppingCartItemsType } from '../models/generate-3-shopping-cart-items-for-online-classes/shopping-cart-items-type';
import { Generate3ShoppingCartItemsForOnlineClasses } from '../static-data/generate-3-shopping-cart-items-for-online-classes';

@Injectable({
  providedIn: 'root'
})
export class Generate3ShoppingCartItemsForOnlineClassesService {
  public getShoppingCartItems(): Observable<ShoppingCartItemsType[]> {
    return of(Generate3ShoppingCartItemsForOnlineClasses['ShoppingCartItemsType']);
  }
}
