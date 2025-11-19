import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule, MatIconButton } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIcon } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSidenav, MatSidenavContainer, MatSidenavContent, MatSidenavModule } from '@angular/material/sidenav';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-sidenav',
  imports: [ MatIcon, MatSidenav, MatTableModule, MatPaginatorModule,
    FormsModule, MatMenuModule, MatCardModule, RouterLink,
    MatIconButton, MatSidenavModule, MatCheckboxModule, CommonModule,
    MatButtonModule, MatSidenavContainer, MatSidenavContent, MatToolbarModule, RouterOutlet],
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.css',
})
export class Sidenav {
  opened=true;
  user:any;
  constructor(private auth:AuthService,private router:Router){
    this.user=this.auth.getCurrentUser();
  }
  logout() {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
  this.router.navigate(['/login']);
}

}
