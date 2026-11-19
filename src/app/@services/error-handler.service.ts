import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class ErrorHandlerService {
  constructor(private snackbar: MatSnackBar) { }

  handleRequestError(error: any) {
    const status = error?.status;
    if (status === 0) {
      // The old app went to /server-alert. That page does not exist now.
      this.callErrorSnackBar('The server is not reachable. Please try again later.');
    } else if (status === 415) {
      this.callErrorSnackBar(`${error.message} - ${error.error?.title}`);
    } else {
      const msg = typeof error?.error === 'string' ? error.error : error?.message;
      this.callErrorSnackBar(msg || 'Something went wrong.');
    }
  }

  private callErrorSnackBar(message: string) {
    this.snackbar.open(message, 'X', {
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: 'errorSnackbar',
      duration: 6000,
    });
  }
}
