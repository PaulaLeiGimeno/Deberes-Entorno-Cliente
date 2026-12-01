import { Component } from '@angular/core';

@Component({
  selector: 'app-article',
  imports: [],
  templateUrl: './article.html',
  styleUrl: './article.css',
})
export class Article {

  public onMouseOverImg($event: MouseEvent): void {
    let image: HTMLImageElement = <HTMLImageElement>$event.target
    image.src = "https://th.bing.com/th/id/R.47e501801b2f2dfdfc0e4d5203a490ac?rik=gy0QgfTSZ3XkIA&pid=ImgRaw&r=0"
  }
  public onMouseOutImg($event: MouseEvent): void {
    let image: HTMLImageElement = <HTMLImageElement>$event.target
    image.src = "https://www.arquitecturaydiseno.es/medio/2023/01/30/santiago-calatrava-ciudad-de-las-artes-y-las-ciencias-de-valencia_a2c24273_1280x794.jpeg"
  }
  public onMouseOverText($event: MouseEvent): void {
    let text: HTMLElement = <HTMLElement>$event.target
    text.style.color = 'red'
  }
    public onMouseOutText($event: MouseEvent): void {
    let text: HTMLElement = <HTMLElement>$event.target
    text.style.color = 'black'
  }
}
