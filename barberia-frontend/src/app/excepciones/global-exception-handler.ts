import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class GlobalExceptionHandler implements ErrorHandler {
  handleError(error: any): void {
    console.error('Error global de la aplicación:', error);
  }
}