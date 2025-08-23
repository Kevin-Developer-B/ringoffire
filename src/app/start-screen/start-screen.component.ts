import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Firestore, collection, collectionData, addDoc, doc, docData } from '@angular/fire/firestore';
import { Game } from 'src/models/game';

@Component({
  selector: 'app-start-screen',
  templateUrl: './start-screen.component.html',
  styleUrls: ['./start-screen.component.scss']
})
export class StartScreenComponent {

  constructor(private firestore: Firestore, private router: Router) {}

  newGame() {
    let game = new Game();
    const gamesRef = collection(this.firestore, 'games');
    addDoc(gamesRef, game.toJson()).then((gameInfo: any) => {
      this.router.navigateByUrl('/game/' + gameInfo['id']);
    })
    
  }

}
