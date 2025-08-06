import { TestBed } from '@angular/core/testing';

import { AsignarPeliculaService } from './asignar-pelicula.service';

describe('AsignarPeliculaService', () => {
  let service: AsignarPeliculaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AsignarPeliculaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
