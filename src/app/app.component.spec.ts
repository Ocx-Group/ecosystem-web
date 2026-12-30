import { TestBed, waitForAsync } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

import { AppComponent } from './app.component';
import { testProviders } from '@app/testing/testing';

describe('AppComponent', () => {
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      // La plantilla solo monta <app-page-loader> y <router-outlet>; no hace
      // falta declararlos para comprobar que el componente arranca.
      schemas: [NO_ERRORS_SCHEMA],
      providers: [...testProviders],
      declarations: [AppComponent]
    }).compileComponents();
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  // El login no monta ningun header: si el idioma no se activa aqui, nadie pide
  // el JSON de traducciones y se ven las claves (SIGNIN.USER-NAME.TEXT).
  it('activa el idioma guardado al arrancar, sin depender del header', () => {
    const previo = localStorage.getItem('lang');
    localStorage.setItem('lang', 'es');
    try {
      const use = spyOn(TestBed.inject(TranslateService), 'use').and.callThrough();

      TestBed.createComponent(AppComponent);

      expect(use).toHaveBeenCalledOnceWith('es');
    } finally {
      if (previo === null) localStorage.removeItem('lang');
      else localStorage.setItem('lang', previo);
    }
  });
});
