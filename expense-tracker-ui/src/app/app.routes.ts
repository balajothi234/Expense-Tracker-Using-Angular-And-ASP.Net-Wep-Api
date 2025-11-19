import { Routes } from '@angular/router';
import { Signup } from './component/signup/signup';
import { Login } from './component/login/login';
import { Sidenav } from './component/sidenav/sidenav';
import { Setting } from './component/setting/setting';
import { Import } from './component/import/import';
import { Dashboard } from './dashboard/dashboard';
import { PaymentsourceChart } from './chart/paymentsource-chart/paymentsource-chart';
import { CategoryChart } from './chart/category-chart/category-chart';
import { authGuard } from './auth-guard';

export const routes: Routes = [
    {path:'',redirectTo:'/login',pathMatch:'full'},
    {path:'login',component:Login},
    {path:'signup',component:Signup},
    {path:'sidenav',component:Sidenav,canActivate: [authGuard],
        children:[
            {path:'',redirectTo:'dashboard',pathMatch: 'full'},
            {path:'dashboard',component:Dashboard,canActivate: [authGuard]},
            {path:'setting',component:Setting,canActivate: [authGuard]},
            {path:'import',component:Import,canActivate: [authGuard]}
        ]
    },
    {path:'paymentchart',component:PaymentsourceChart,canActivate: [authGuard]},
    {path:'categorychart',component:CategoryChart,canActivate: [authGuard]}
];
