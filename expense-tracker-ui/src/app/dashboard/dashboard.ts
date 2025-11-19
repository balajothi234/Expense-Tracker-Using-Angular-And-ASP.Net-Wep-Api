import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { EmailValidator, FormsModule } from '@angular/forms';
import { MatButtonModule, MatIconButton } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIcon } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CategoryChart } from '../chart/category-chart/category-chart';
import { PaymentsourceChart } from '../chart/paymentsource-chart/paymentsource-chart';
import { ExpenseService } from '../services/expense-service';
@Component({
  selector: 'app-dashboard',
  imports: [MatTableModule,MatPaginator,MatPaginatorModule,CategoryChart,
           FormsModule,MatMenuModule,MatCardModule,PaymentsourceChart,
           MatIcon, MatTableModule, MatPaginator, MatPaginatorModule,
           FormsModule, MatMenuModule, MatCardModule,
          MatIconButton, MatSidenavModule, MatCheckboxModule, CommonModule,
    MatButtonModule, MatToolbarModule,
     MatSidenavModule, MatCheckboxModule,CommonModule,
    MatButtonModule, MatToolbarModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {


}
