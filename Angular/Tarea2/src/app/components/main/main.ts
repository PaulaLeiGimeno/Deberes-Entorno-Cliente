import { NgClass, NgStyle } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-main',
  imports: [NgStyle, NgClass],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  public frutas: string[][] = [
    ['Plátanos', 'url(https://opcions.org/wp-content/uploads/elementor/thumbs/rodrigo-dos-reis-DkTuGvgPotA-unsplash-qbrgm58kns2gzbldv8ugsemj1uy625yunh8ol5b3ls.jpg)'],
    ['Kiwis', 'url(https://i.blogs.es/df8116/kiwis1/840_560.jpg)'],
    ['Manzanas', 'url(https://www.bmsupermercados.es/fotografias/noticias/bm-manzanas.jpg)'],
    ['Peras', 'url(https://farmaciaribera.es/blog/wp-content/uploads/2020/01/Beneficios-de-comer-peras-1024x680.jpg)']
  ]
  public verduras: string[][] = [
    ['Lechuga', 'url(https://www.lavanguardia.com/files/og_thumbnail/uploads/2021/03/05/60421be64918d.jpeg)'],
    ['Tomates', 'url(https://e00-elmundo.uecdn.es/assets/multimedia/imagenes/2024/03/07/17098165627875.jpg)'],
    ['Berenjenas', 'url(https://estaticos-cdn.prensaiberica.es/clip/7d08691e-b082-4540-ad4f-51dc14f8d23b_16-9-aspect-ratio_default_0.jpg)'],
    ['Cebollas', 'url(https://imagenes.20minutos.es/files/image_1920_1080/uploads/imagenes/2023/10/02/morada-blanca-charlota-para-que-se-utiliza-cada-tipo-de-cebolla.jpeg)']
  ]

  public showingModal: boolean = false;
  public isFruit: boolean = true;
  public arrayIndex: number = 0;

  public onClickModal(i: number, fruitOrNot: boolean): void {
    this.showingModal = !this.showingModal;

    this.arrayIndex = i;
    this.isFruit = fruitOrNot;
  }


  public closeModal(): void {
    this.showingModal = false;
  }

}
