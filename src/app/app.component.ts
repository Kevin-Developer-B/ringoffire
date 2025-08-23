import { Component, inject, OnInit } from '@angular/core';
import { Firestore, collectionData, collection, doc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  // imports: [],
})
export class AppComponent implements OnInit{
  title = 'ringoffire';
  firestore: Firestore = inject(Firestore);

  constructor() {
    
  }

  ngOnInit(): void {}

  getAllGamesRef() {
    return collection(this.firestore, 'games')
  }

  getSIngleGameRef(colId:string, docId:string) {
    return doc(collection(this.firestore, colId), docId)
  }

  testFirestore() {}
}
