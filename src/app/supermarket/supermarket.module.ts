import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { SupermarketRoutingModule } from './supermarket-routing.module';
import { SupermarketHomeComponent } from './supermarket-home/supermarket-home.component';
import { SupermarketNewComponent } from './supermarket-new/supermarket-new.component';
import { SupermarketDetailComponent } from './supermarket-detail/supermarket-detail.component';

@NgModule({
  declarations: [
    SupermarketHomeComponent,
    SupermarketNewComponent,
    SupermarketDetailComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    SupermarketRoutingModule,
    MatTableModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ]
})
export class SupermarketModule { }
