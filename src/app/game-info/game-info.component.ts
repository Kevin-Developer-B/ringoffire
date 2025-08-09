import { Component, Input, OnChanges } from '@angular/core';

@Component({
  selector: 'app-game-info',
  templateUrl: './game-info.component.html',
  styleUrls: ['./game-info.component.scss']
})
export class GameInfoComponent implements OnChanges {

  cardAction = [
    { title: 'Waterfall', description: 'Everyone has to start drinking at the same time. As soon as player 1 stops drinking, player' },
    { title: 'You', description: 'dvvvfv' },
    { title: 'Me', description: 'vvfyvv' },
    { title: 'Category', description: 'vfvvfvfvvyv' },
    { title: 'Bust a jive', description: 'sfdfdf' },
    { title: 'Chicks', description: 'vdvv' },
    { title: 'Heaven', description: 'vvbccc cx' },
    { title: 'Mate', description: 'cccc' },
    { title: 'Thumbmaster', description: 'vfbjikkki' },
    { title: 'Men', description: 'kikjm,jh,mgm' },
    { title: 'Quizmaster', description: 'gjmgjm' },
    { title: 'Never have i ever...', description: 'gjmjmm' },
    { title: 'Rule', description: 'jmjmgjhmhgm' },
  ]

  title: string = '';
  description = ''

  @Input() card: string | undefined = '';

  constructor() { }

  ngOnChanges(): void {
    if (this.card) {
      console.log('current card:', this.card);
      let cardNumber = +this.card.split('_')[1];
      this.title = this.cardAction[cardNumber - 1].title;
      this.description = this.cardAction[cardNumber - 1].description;
    }

  }

}
