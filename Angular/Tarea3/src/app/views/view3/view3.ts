import { NgStyle } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-view3',
  imports: [NgStyle],
  templateUrl: './view3.html',
  styleUrl: './view3.css',
})
export class View3 {
  public titlesOnly = signal<boolean>(true);
  public bigImgSrc = signal<string>('');
  public isTheProductFruits = signal<boolean>(false);

  public produceLinks: string[][] = [
    [
      'https://www.quimicaysociedad.org/wp-content/uploads/2015/06/platano.jpg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCgKX6D6aT9vA7qpJOrKatESPD4cLb5sfRdxa1HL4nxh8PsDhQXLjhIWo3&s=10',
      'https://i0.wp.com/foodandwineespanol.com/wp-content/uploads/2018/09/destacada-manzanas.webp?fit=1200%2C800&ssl=1',
    ],
    [
      'https://www.lavanguardia.com/files/og_thumbnail/uploads/2021/03/05/60421be64918d.jpeg',
      'https://estaticos-cdn.prensaiberica.es/clip/7d08691e-b082-4540-ad4f-51dc14f8d23b_16-9-aspect-ratio_default_0.jpg',
      'https://imagenes.20minutos.es/files/image_1920_1080/uploads/imagenes/2023/10/02/morada-blanca-charlota-para-que-se-utiliza-cada-tipo-de-cebolla.jpeg',
    ],
  ];

  public onFruitTitleClick(): void {
    this.titlesOnly.set(!this.titlesOnly());
    this.isTheProductFruits.set(true);
  }
  public onVeggiesTitleClick(): void {
    this.titlesOnly.set(!this.titlesOnly());
    this.isTheProductFruits.set(false);
  }

  public onImgClick($event: MouseEvent): void {
    let imgClicked: HTMLImageElement = <HTMLImageElement>$event.target;
    this.bigImgSrc.set(imgClicked.src);
  }
}
