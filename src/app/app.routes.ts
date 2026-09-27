import { Routes } from '@angular/router';
import {HomeComponent} from './components/home/home';
import {AboutComponent} from './components/about/about';
import {ServicesComponent} from './components/services/services';
import {ContactComponent} from './components/contact/contact';
import {ProjectsComponent} from './components/projects/projects';

export const routes: Routes = [
    { path: '', component: HomeComponent, title: 'Aganyi Innocent Atabuchi | Biomedical Science Student & Software Developer' },
    { path: 'about', component: AboutComponent, title: 'About | Aganyi Innocent Atabuchi' },
    { path: 'services', component: ServicesComponent, title: 'Services | Aganyi Innocent Atabuchi' },
    { path: 'contact', component: ContactComponent, title: 'Contact | Aganyi Innocent Atabuchi' },
    { path: 'projects', component: ProjectsComponent, title: 'Projects | Aganyi Innocent Atabuchi' },
    { path: '**', redirectTo: '', }
];
