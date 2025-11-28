import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FooterComponent } from './common/footer/footer.component';
import { HeaderComponent } from './common/header/header.component';
import { NavComponent } from './common/nav/nav.component';
import { SidebarComponent } from './common/sidebar/sidebar.component';
import { HomeComponent } from './components/home/home.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ServerCredListComponent } from './components/server-cred/server-cred-list/server-cred-list.component';
import { ServiceHttp } from './services/serviceHttp.service';
import { ServerCredAddComponent } from './components/server-cred/server-cred-add/server-cred-add.component';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';  

@NgModule({
  declarations: [
    AppComponent,
    FooterComponent,
    HeaderComponent,
    NavComponent,
    SidebarComponent,
    HomeComponent,
    ServerCredListComponent,
    ServerCredAddComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    NgbModule,
    FormsModule,
    CKEditorModule,
  ],
  providers: [ ServiceHttp ],
  bootstrap: [AppComponent]
})
export class AppModule { }