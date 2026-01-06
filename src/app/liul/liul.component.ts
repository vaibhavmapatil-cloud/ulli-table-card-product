import { Component, OnInit } from '@angular/core';
import { colors, fullStackRoadmap } from '../shared/const/data';

@Component({
  selector: 'app-liul',
  templateUrl: './liul.component.html',
  styleUrls: ['./liul.component.scss']
})
export class LiulComponent implements OnInit {

  constructor() { }
  fullstack:Array<string>=fullStackRoadmap;
  color:Array<string>=colors;
  ngOnInit(): void {
  }

}
