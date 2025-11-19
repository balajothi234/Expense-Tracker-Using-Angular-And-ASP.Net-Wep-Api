import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { AuthService } from '../../services/auth-service';
@Component({
  selector: 'app-signup',
  imports: [    ReactiveFormsModule,
     CommonModule,
     MatButtonModule,MatSnackBarModule,
    MatDividerModule,
     MatFormFieldModule,
      MatIcon,
       MatInputModule,
       RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  signupForm:any;
  message:any;
constructor(private fb: FormBuilder, private auth: AuthService, private router: Router,private snackBar:MatSnackBar) {
  this.signupForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
password: [
  '',
  [
    Validators.required,
    Validators.minLength(6),
    Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{6,}$/)
  ]
],
});
}
onSignup(){
   if (this.signupForm.invalid) return ;

    this.auth.signup(this.signupForm.value).subscribe({
      next: () => {
        // alert('Signup successful!');
          this.showSnackBar('Signup Successfull', 'success');
          this.signupForm.reset();
        // this.router.navigate(['/login']);
      },
       error: (err) => {
      const msg = err.error?.message || 'User already exists';
      this.showSnackBar(msg, 'error');
       }  
    });
  
  }
      // Snackbar
  showSnackBar(message: string, type: 'success' | 'error' | 'warning') {
    this.snackBar.open(message, '', {
      duration: 2000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      
      panelClass: [`${type}-snackbar`],
    });
  }
}

