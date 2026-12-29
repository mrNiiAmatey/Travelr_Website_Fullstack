import { HttpInterceptor, HTTP_INTERCEPTORS, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Injectable, Provider } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthenticationService } from '../services/authentication.service';

/** Adds "Authorization: Bearer <token>" to API calls when the user is logged in. */
@Injectable()
export class JwtInterceptor implements HttpInterceptor {

  constructor(private authenticationService: AuthenticationService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const isAuthAPI = request.url.endsWith('/login') || request.url.endsWith('/register');

    if (!isAuthAPI && this.authenticationService.isLoggedIn()) {
      const token = this.authenticationService.getToken();
      return next.handle(request.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      }));
    }
    return next.handle(request);
  }
}

export const authInterceptProvider: Provider = {
  provide: HTTP_INTERCEPTORS,
  useClass: JwtInterceptor,
  multi: true
};
