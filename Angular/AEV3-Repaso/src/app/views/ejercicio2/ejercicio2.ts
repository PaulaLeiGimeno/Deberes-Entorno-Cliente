import { NgStyle } from '@angular/common';
import { Component, signal } from '@angular/core';


@Component({
  selector: 'app-ejercicio2',
  imports: [NgStyle],
  templateUrl: './ejercicio2.html',
  styleUrl: './ejercicio2.css',
})
export class Ejercicio2 {
  public whatShowing = signal<string>('none');
  public isShowing: boolean = false;
  public imageUsed = signal<string>('');
  public imageIndex = signal<number>(1);
  public arrayImages = signal<string[][]>([[]])
  public categorySelected: string = '';

  public onClickCategories(category: string): void {
    if (!this.isShowing) {
      this.categorySelected = category;
      this.whatShowing.set('four');
      this.arrayImages.set([
        [`../../../ejercicio3/${this.categorySelected}/2.jpg`, `../../../ejercicio3/${this.categorySelected}/3.jpg`],
        [`../../../ejercicio3/${this.categorySelected}/4.jpg`, `../../../ejercicio3/${this.categorySelected}/5.jpg`]
      ])
    }
    else {
      if (category == this.categorySelected) {
        this.whatShowing.set('none');
      } else {
        this.categorySelected = category;
        this.arrayImages.set([
          [`../../../ejercicio3/${this.categorySelected}/2.jpg`, `../../../ejercicio3/${this.categorySelected}/3.jpg`],
          [`../../../ejercicio3/${this.categorySelected}/4.jpg`, `../../../ejercicio3/${this.categorySelected}/5.jpg`]
        ])
      }
    }
    this.isShowing = !this.isShowing
  }

  public onClickImageOfAnAlreadySelectedCategory($event: MouseEvent): void {
    let imgClicked: HTMLImageElement = <HTMLImageElement>$event.target
    this.whatShowing.set('one');
    this.imageUsed.set(imgClicked.src);
  }
  public goBack(): void {
    this.whatShowing.set('four');
    this.arrayImages.set([
      [`../../../ejercicio3/${this.categorySelected}/2.jpg`, `../../../ejercicio3/${this.categorySelected}/3.jpg`],
      [`../../../ejercicio3/${this.categorySelected}/4.jpg`, `../../../ejercicio3/${this.categorySelected}/5.jpg`]
    ])
  }
}
