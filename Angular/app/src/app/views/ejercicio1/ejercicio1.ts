import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-ejercicio1',
  imports: [],
  templateUrl: './ejercicio1.html',
  styleUrl: './ejercicio1.css',
})
export class Ejercicio1 {


  public series: { title: string; image: string; characters: { name: string; actor: string; }[] }[] =
    [
      {
        title: 'Los Soprano',
        image: 'https://www.econlib.org/wp-content/uploads/2019/04/sopranos-1024x576.jpg',
        characters: [
          { name: 'Tony Soprano', actor: 'James Gandolfini' },
          { name: 'Carmela Soprano', actor: 'Edie Falco' },
          { name: 'Anthony Jr', actor: 'Robert Iler' }
        ]
      },
      {
        title: 'The Wire',
        image: 'https://static.eldiario.es/clip/b54586cd-ed86-403d-bdc6-68d00bc6a7f8_16-9-discover-aspect-ratio_default_0.jpg',
        characters: [
          { name: 'McNulty', actor: 'Dominic West' },
          { name: 'Stringer Bell', actor: 'Idris Elba' },
          { name: 'Omar', actor: 'Michael K. Williams' }
        ]
      },
      {
        title: 'Seinfeld',
        image: 'https://i.blogs.es/a8b525/seinfeld-30-anos/1366_2000.jpg',
        characters: [
          { name: 'Jerry', actor: 'Jerry Seinfeld' },
          { name: 'George', actor: 'Jason Alexander' },
          { name: 'Kramer', actor: 'Michael Richards' }
        ]
      }
    ];

  public movies: { title: string; image: string; characters: { name: string; actor: string; }[] }[] =
    [
      {
        title: 'Ciudadano Kane',
        image: 'https://www.lavanguardia.com/files/og_thumbnail/uploads/2016/04/29/5fa2b3071a2ce.jpeg',
        characters: [
          { name: 'Kane', actor: 'Orson Welles' },
          { name: 'Jedediah Leland', actor: 'Joseph Cotten' },
          { name: 'Susan Alexander Kane', actor: 'Dorothy Comingore' }
        ]
      },
      {
        title: 'Taxi Driver',
        image: 'https://www.cinetecamadrid.com/sites/default/files/activity/image/Taxi%20Driver2.jpg',
        characters: [
          { name: 'Travis Bickle', actor: 'Robert De Niro' },
          { name: 'Iris', actor: 'Jodie Foster' },
          { name: 'Betsy', actor: 'Cybill Shepherd' }
        ]
      },
      {
        title: 'Sin perdón',
        image: 'https://hips.hearstapps.com/es.h-cdn.co/fotoes/images/cinefilia/por-un-punado-de-westerns.-las-50-peliculas-esenciales-del-oeste/49-sin-perdon/82244731-1-esl-ES/49-SIN-PERDON.jpg?crop=1.00xw:0.752xh;0,0.0361xh&resize=1200:*',
        characters: [
          { name: 'Bill Munny', actor: 'Clint Eastwood' },
          { name: 'Little Bill Daggett', actor: 'Gene Hackman' },
          { name: 'Ned Logan', actor: 'Morgan Freeman' }
        ]
      }
    ];


  public isSeriesShowing: boolean = true;

  public nameAndImgDisplaying = signal<string[]>(['Los soprano', 'https://www.econlib.org/wp-content/uploads/2019/04/sopranos-1024x576.jpg']);
  public actorDisplaying = signal<string[]>(['Tony Soprano', 'James Gandolfini']);

  public nameAndImgCounter: number = 0;
  public actorsCounter: number = 0

  public onClickNextSerieOrMovie(): void {
    if (this.nameAndImgCounter == this.series.length - 1) {
      this.nameAndImgCounter = 0;
    } else {
      this.nameAndImgCounter++;
    }
    this.nameAndImgDisplaying.set([this.series[this.nameAndImgCounter].title, this.series[this.nameAndImgCounter].image])
    this.actorDisplaying.set([this.series[this.nameAndImgCounter].characters[0].name, this.series[this.nameAndImgCounter].characters[0].actor])
  }

  public onClickPrevSerieOrMovie(): void {
    if (this.nameAndImgCounter == 0) {
      this.nameAndImgCounter = this.series.length - 1;
    } else {
      this.nameAndImgCounter--;
    }
    this.nameAndImgDisplaying.set([this.series[this.nameAndImgCounter].title, this.series[this.nameAndImgCounter].image])
    this.actorDisplaying.set([this.series[this.nameAndImgCounter].characters[0].name, this.series[this.nameAndImgCounter].characters[0].actor])
  }





  public onClickNextActor(): void {
    if (this.actorsCounter == this.series[this.nameAndImgCounter].characters.length - 1) {
      this.actorsCounter = 0;
    } else {
      this.actorsCounter++;
    }

    this.actorDisplaying.set([this.series[this.nameAndImgCounter].characters[this.actorsCounter].name, this.series[this.nameAndImgCounter].characters[this.actorsCounter].actor])
  }

  public onClickPrevActor(): void {
    if (this.actorsCounter == 0) {
      this.actorsCounter = this.series[this.nameAndImgCounter].characters.length - 1;
    } else {
      this.actorsCounter--;
    }

    this.actorDisplaying.set([this.series[this.nameAndImgCounter].characters[this.actorsCounter].name, this.series[this.nameAndImgCounter].characters[this.actorsCounter].actor])
  }




}