import { Injectable } from '@angular/core';
import { Logger } from './logger';

@Injectable({
  providedIn: 'root',
})
export class Calculadora {
  constructor(private logger: Logger) {}

  calcular(num1: number, num2: number, operacao: string) {
    switch (operacao) {
      case 'soma':
        return num1 + num2;
      case 'subtracao':
        return num1 - num2;
      case 'multiplicacao':
        return num1 * num2;
      case 'divisao':
        return num1 / num2;
      default:
        this.logger.log('Operação inválida');
        return null;
    }
  }
}
