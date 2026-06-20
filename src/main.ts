import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Boots the standalone root component using the app-wide providers
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
