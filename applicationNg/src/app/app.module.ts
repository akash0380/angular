import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';

import {UsersComponent} from './components/users/users.component';
import {HomeComponent} from './components/home/home.component';
import {AppComponent} from './app.component';
import {HeaderComponent} from './common/header/header.component';
import {FooterComponent} from './common/footer/footer.component';
import {NavComponent} from './common/nav/nav.component';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

//for material dependencies starts
import { MatCheckboxModule } from '@angular/material/checkbox';
import {MatTableModule} from '@angular/material/table';
import {MatInputModule} from '@angular/material/input';
import { HttpModule } from '@angular/http';
import { ServiceHttp } from './common/service-http.service';
import { ReverseStr } from './common/pipes/reverseString';
import { FormsModule } from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PopupComponent } from './common/popup/popup.component';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
//for material dependencies ends

const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'users', component: UsersComponent},
];

@NgModule({
  declarations: [
    AppComponent,
    UsersComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    NavComponent,
    ReverseStr,
    PopupComponent
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    MatTableModule,
    MatCheckboxModule,
    HttpModule,
    MatProgressSpinnerModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    FormsModule,
    MatIconModule,
    BrowserAnimationsModule
  ],
  providers: [ServiceHttp, MatDatepickerModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
