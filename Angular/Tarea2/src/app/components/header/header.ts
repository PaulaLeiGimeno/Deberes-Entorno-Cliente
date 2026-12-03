import { NgStyle } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [NgStyle],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  public isFrutas: boolean = true;
  public onClickFrutas(): void {
    this.isFrutas = true
  }
  public onClickVerduras(): void {
    this.isFrutas = false
  }
}
