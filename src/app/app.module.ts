import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { LiulComponent } from './liul/liul.component';
import { TableComponent } from './table/table.component';
import { CardComponent } from './card/card.component';
import {MatDividerModule} from '@angular/material/divider';
import { ProductComponent } from './product/product.component';

@NgModule({
  declarations: [
    AppComponent,
    LiulComponent,
    TableComponent,
    CardComponent,
    ProductComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
