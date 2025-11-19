import { Component } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [MatFormFieldModule,CommonModule,ReactiveFormsModule,MatIcon,MatButtonModule,
      MatDividerModule,MatInputModule,RouterModule,
    RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
message='';
loginForm:any;
constructor(private auth:AuthService,private snackBar:MatSnackBar,private fb:FormBuilder,private router:Router){
  this.loginForm=this.fb.group({
      email:['',[Validators.required,Validators.email]],
password: [
  '',
  [
    Validators.required,
    Validators.minLength(6),
    Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{6,}$/)
  ]
],
  })
}

 login() {
 if (this.loginForm.invalid) return  this.loginForm.reset();;

    this.auth.login(this.loginForm.value).subscribe({

      next: (res: any) =>{ 
        this.message='';
         localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        // alert('Login successful!');
         this.showSnackBar('Login successful', 'success');
        this.router.navigate(['/sidenav/dashboard']);
         this.loginForm.reset();
      },
      error: (err) =>{
        // this.message=err.error.message||"Invaild email or password";
        this.showSnackBar('invaild email or password','error');
      }
    });
}

      // Snackbar
  showSnackBar(message: string, type: 'success' | 'error' | 'warning') {
    this.snackBar.open(message, '', {
      duration: 1500,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      
      panelClass: [`${type}-snackbar`],
    });
  }
}

