import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Calculadora } from './calculadora';
import { Logger } from './logger';

describe('Calculadora', () => {
  let service: Calculadora;
  let loggerSpy: { log: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    loggerSpy = { log: vi.fn() };
    TestBed.configureTestingModule({
      providers: [Calculadora, 
        {provide: Logger, useValue: loggerSpy}
      ],
    });
    service = TestBed.inject(Calculadora);
  });

  it('Deve somar corretamente dois numeros', () => {
    expect(service).toBeTruthy();
    const result = service.calcular(1, 2, 'soma');
    expect(result).toBe(3)
  });

  it('Deve subtrair corretamente dois numeros', () => {
    expect(service).toBeTruthy();
    const result = service.calcular(15, 10, 'subtracao');
    expect(result).toBe(5)
  });

  it('Deve multiplicar corretamente dois numeros', () => {
    expect(service).toBeTruthy();
    const result = service.calcular(4, 6, 'multiplicacao');
    expect(result).toBe(24)
  });

  it('Deve dividir corretamente dois numeros', () => {
    expect(service).toBeTruthy();
    const result = service.calcular(100, 2, 'divisao');
    expect(result).toBe(50)
  });

  it('Deve retornar null se a operação for inválida', () => {
    expect(service).toBeTruthy();
    const result = service.calcular(100, 2, 'fdsnvdso');
    expect(result).toBeNull();
    expect(loggerSpy.log).toHaveBeenCalledTimes(1)
  });
});
