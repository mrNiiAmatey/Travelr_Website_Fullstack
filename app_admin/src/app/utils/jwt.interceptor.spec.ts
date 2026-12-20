import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { authInterceptProvider } from './jwt.interceptor';
import { AuthenticationService } from '../services/authentication.service';

describe('JwtInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let loggedIn: boolean;

  beforeEach(() => {
    loggedIn = true;
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        authInterceptProvider,
        {
          provide: AuthenticationService,
          useValue: { isLoggedIn: () => loggedIn, getToken: () => 'abc123' }
        }
      ]
    });
    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('adds the bearer token when logged in', () => {
    http.get('/api/trips').subscribe();
    const req = httpMock.expectOne('/api/trips');
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc123');
    req.flush([]);
  });

  it('does not add the token to login calls', () => {
    http.post('/api/login', {}).subscribe();
    const req = httpMock.expectOne('/api/login');
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({});
  });

  it('does not add the token when logged out', () => {
    loggedIn = false;
    http.get('/api/trips').subscribe();
    const req = httpMock.expectOne('/api/trips');
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush([]);
  });
});
