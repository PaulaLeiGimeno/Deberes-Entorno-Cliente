import { Component } from '@angular/core';
import { Menu } from './menu/menu';
import { Article } from './article/article';

@Component({
  selector: 'app-main',
  imports: [Menu, Article],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {}
