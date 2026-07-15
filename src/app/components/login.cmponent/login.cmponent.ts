import { Component, inject } from '@angular/core';
import { ICredential } from '../../models/interfaces/structures';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login.cmponent',
  imports: [FormsModule],
  templateUrl: './login.cmponent.html',
  styleUrl: './login.cmponent.scss',
})
export class LoginCmponent {
  loginObj: ICredential = {
    username: '',
    password: '',
  };
  router = inject(Router);

  onLogin() {
    if (
      this.loginObj.username == environment.USERNAME &&
      this.loginObj.password == environment.PASSWORD
    ) {
      localStorage.setItem('loggedIn', this.loginObj.username);
      this.router.navigateByUrl('/dash');
      return;
    }
    alert('Incorrect password ' + this.loginObj.username);
  }
}
