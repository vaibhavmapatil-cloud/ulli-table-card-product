import { Component, OnInit } from '@angular/core';
import { Itable } from '../shared/models/int';
import { tableData } from '../shared/const/data';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent implements OnInit {

  constructor() { }
tables: Array <Itable> = tableData;
  ngOnInit(): void {
  }

}
