import { Component, OnInit, inject } from '@angular/core';
import { Game } from 'src/models/game';
import { MatDialog } from '@angular/material/dialog';
import { DialogAddPlayerComponent } from '../dialog-add-player/dialog-add-player.component';

import { Firestore, collection, collectionData, addDoc, doc, docData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { updateDoc } from 'firebase/firestore';

@Component({
  selector: 'app-game',
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss']
})
export class GameComponent implements OnInit {
  game!: Game;
  gameId!: string;


  firestore: Firestore = inject(Firestore);
  games$!: Observable<any[]>;

  constructor(private route: ActivatedRoute, public dialog: MatDialog) { }

  ngOnInit(): void {
    this.newGame();

    this.route.params.subscribe((params) => {
      console.log(params);
      this.gameId = params['id']

      const gameDocRef = doc(this.firestore, 'games', this.gameId);
      docData(gameDocRef).subscribe((game: any) => {
        console.log('Game aus Firestore:', game);
        this.game.currentPlayer = game.currentPlayer;
        this.game.playedCards = game.playedCards;
        this.game.players = game.players;
        this.game.stack = game.stack;
        this.game.pickCardAnimation = game.pickCardAnimation;
        this.game.currentCard = game.currentCard;
      });

      // doc(this.firestore, 'game', params['id']);
      // collectionData(collection(this.firestore, 'games')).subscribe(game => {
      // console.log('Game update:', game);
      // this.game.currentPlayer = game.currentPlayer;
      // this.game.playedCards = game.currentPlayer;
      // this.game.players = game.currentPlayer;
      // this.game.playedCards = game.currentPlayer;
      // });

    })

    // const gamesRef = collection(this.firestore, 'games');
    // collectionData(gamesRef).subscribe((games) => {
    //   console.log('Games aus Firestore:', games);
    // });


  }

  newGame() {
    this.game = new Game();
  }

  pickCard() {
    if (!this.game.pickCardAnimation) {
      this.game.currentCard = this.game.stack.pop();
      this.game.pickCardAnimation = true;
      this.game.currentPlayer++;
      this.game.currentPlayer = this.game.currentPlayer % this.game.players.length;
      this.saveGame();
      setTimeout(() => {
        this.game.playedCards.push(this.game.currentCard!);
        this.game.pickCardAnimation = false;
        this.saveGame();
      }, 1000);
    }
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(DialogAddPlayerComponent);

    dialogRef.afterClosed().subscribe((name: string) => {
      if (name && name.length > 0) {
        this.game.players.push(name);
        this.saveGame();
      }

    });
  }

  saveGame() {
    const gameDocRef = doc(this.firestore, 'games', this.gameId);
    updateDoc(gameDocRef, this.game.toJson())
  }
}
