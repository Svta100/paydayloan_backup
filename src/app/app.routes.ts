import { Routes } from '@angular/router';
import { LoanApply } from './loan-apply/loan-apply';
import { Contactus } from './contactus/contactus';
import { AboutUs } from './about-us/about-us';
import { Home } from './home/home';
import { ErrorPage } from './error-page/error-page';
import { HowItWorks } from './how-it-works/how-it-works';
import { Servies } from './servies/servies';
import { News } from './news/news';

export const routes: Routes = [
    {
        path: '',
        component:Home
    },
    {
        path: 'home',
        component:Home
    },
    {
        path:'apply',
        component: LoanApply
    },
    {
        path:'contactus',
        component:Contactus
    },
    {
        path:'aboutus',
        component:AboutUs
    },
    {
        path:'servies',
        component:Servies
    },
    {
        path:'howitworks',
        component:HowItWorks
    },
    {
        path:'news',
        component:News
    },
    {
        path: '**',
        component:ErrorPage
    }
];
