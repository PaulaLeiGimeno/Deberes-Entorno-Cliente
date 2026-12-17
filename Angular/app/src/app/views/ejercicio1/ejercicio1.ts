import { Component, signal } from '@angular/core';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-ejercicio1',
  imports: [NgStyle],
  templateUrl: './ejercicio1.html',
  styleUrl: './ejercicio1.css',
})
export class Ejercicio1 {
  public food: { category: string; subcategory: string[] }[] = [
    {
      category: 'bebidas',
      subcategory: ['alcohol', 'cafe', 'infusiones'],
    },
    {
      category: 'entrantes',
      subcategory: [],
    },
    {
      category: 'postres',
      subcategory: ['fruta', 'tartas'],
    },
  ];
  public categoryIndex: number = 0;
  public showingStage: number = 1;
  public categoryInUse = signal<{ category: string; subcategory: string[] }>(
    this.food[this.categoryIndex],
  );
  public subcategoryInUse = signal<string>(this.categoryInUse().subcategory[0]);
  public bigImage = signal<string>(
    `/ejercicio1/${this.categoryInUse().category}/${this.subcategoryInUse()}/1.jpg`,
  );

  public onClickChangeCategory(displacement: number) {
    this.showingStage = 1;
    let total: number = this.food.length;
    this.categoryIndex = (this.categoryIndex + displacement + total) % total;
    this.categoryInUse.set(this.food[this.categoryIndex]);
    this.subcategoryInUse.set(this.categoryInUse().subcategory[0]);

    if (this.categoryInUse().subcategory.length == 0) {
      this.bigImage.set(`/ejercicio1/${this.categoryInUse().category}/1.jpg`);
    } else {
      this.bigImage.set(
        `/ejercicio1/${this.categoryInUse().category}/${this.subcategoryInUse()}/1.jpg`,
      );
    }
  }
  public onClickChangeSubcategory($event: MouseEvent) {
    let h2Clicked: HTMLElement = <HTMLElement>$event.target;
    this.subcategoryInUse.set(h2Clicked.textContent);

    this.showingStage = 2;
  }

  public onClickChangeBigImg($event: MouseEvent) {
    let clickedImg: HTMLImageElement = <HTMLImageElement>$event.target;
    this.bigImage.set(clickedImg.src);
    this.showingStage = 3;
  }

  public onClickTitle(): void {
    this.showingStage = 1;
  }
}
