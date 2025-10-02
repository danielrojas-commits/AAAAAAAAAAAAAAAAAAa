import { Routes } from '@angular/router';
import {HOME} from './home/home';
import { CONTACTO} from './contacto/contacto';

export const routes: Routes = [
    {path: '', component: HOME},
    {path: 'contacto', component:CONTACTO}
    
];
