import { Component } from '@angular/core';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  public isShowing: boolean = false

  public onClick($event: MouseEvent): void {
    this.isShowing = !this.isShowing


  }
}
