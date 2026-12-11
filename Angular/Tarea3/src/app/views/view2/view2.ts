import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-view2',
  imports: [NgClass, NgStyle],
  templateUrl: './view2.html',
  styleUrl: './view2.css',
})
export class View2 {
  public shown: number = 0;
  public increasing = true;
  public onClick($event: MouseEvent): void {
    let lorem: HTMLElement = <HTMLElement>$event.target;
    if (this.shown == 5) {
      this.increasing = false
    }
    if (this.shown == 0) {
      this.increasing = true
    }

    if(this.increasing==true){
      this.shown++;
    }else{
      this.shown--;
    }



  }
}
