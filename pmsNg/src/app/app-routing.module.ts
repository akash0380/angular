import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {HomeComponent} from './components/home/home.component';
import { ServerCredAddComponent } from './components/server-cred/server-cred-add/server-cred-add.component';
import { ServerCredListComponent } from './components/server-cred/server-cred-list/server-cred-list.component';

const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'serverCredAdd', component: ServerCredAddComponent},
  {path: 'serverCredList', component: ServerCredListComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
