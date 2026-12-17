import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-ejercicio2',
  imports: [],
  templateUrl: './ejercicio2.html',
  styleUrl: './ejercicio2.css',
})
export class Ejercicio2 {
  public fruits: string[] = ['banana', 'melon', 'orange', 'peach', 'strawberry', 'watermelon'];

  public bigImgSrc1 = signal<string>('../../../ejercicio2/banana/1.jpg');
  public bigImgSrc2 = signal<string>('../../../ejercicio2/banana/2.jpg');
  public state: number = 1;
  public onClickSmallImg(fruit: string): void {
    this.bigImgSrc1.set('../../../ejercicio2/' + fruit + '/1.jpg');
    this.bigImgSrc2.set('../../../ejercicio2/' + fruit + '/2.jpg');
    this.state = 2;
  }
  public onClickBigImg(stateToChangeTo: number): void {
    this.state = stateToChangeTo;
  }
}
