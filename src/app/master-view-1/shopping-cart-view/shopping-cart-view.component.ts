import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IGX_NAVBAR_DIRECTIVES, IgxAvatarComponent, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { ShoppingCartItemsType } from '../../models/generate-3-shopping-cart-items-for-online-classes/shopping-cart-items-type';
import { Generate3ShoppingCartItemsForOnlineClassesService } from '../../services/generate-3-shopping-cart-items-for-online-classes.service';

@Component({
  selector: 'app-shopping-cart-view',
  imports: [IGX_NAVBAR_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxIconButtonDirective, IgxIconComponent, IgxButtonDirective, IgxAvatarComponent],
  templateUrl: './shopping-cart-view.component.html',
  styleUrls: ['./shopping-cart-view.component.scss']
})
export class ShoppingCartViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public generate3ShoppingCartItemsForOnlineClassesShoppingCartItems: ShoppingCartItemsType[] = [];

  constructor(
    public generate3ShoppingCartItemsForOnlineClassesService: Generate3ShoppingCartItemsForOnlineClassesService,
  ) {}


  ngOnInit() {
    this.generate3ShoppingCartItemsForOnlineClassesService.getShoppingCartItems().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.generate3ShoppingCartItemsForOnlineClassesShoppingCartItems = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
