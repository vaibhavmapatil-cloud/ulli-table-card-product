import { Component, OnInit } from '@angular/core';
import { Icard } from '../shared/models/int';
import { cards } from '../shared/const/data';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {

  constructor() { }
card : Array <Icard>=cards;
  ngOnInit(): void {
  }

}
