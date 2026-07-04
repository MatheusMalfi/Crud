import { Component, Inject } from '@angular/core';
import { User } from '../../../interfaces/user';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-modal-view-user',
  templateUrl: './modal-view-user.component.html',
  styleUrl: './modal-view-user.component.scss'
})
export class ModalViewUserComponent {
  userData: User;
  
  constructor(
    public dialogRef: MatDialogRef<ModalViewUserComponent>,     // caso eu queira fechar o modal ou fazer alguma coisa com ele, o "dialogRef" se referencia a ele mesmo
    @Inject(MAT_DIALOG_DATA) public data: any                   // variável que recebe os dados do Modal (data)
  ) {
    this.userData = data;
        console.log('Dados do user: ', this.userData);
  }

  closeModal() { this.dialogRef.close(); }
}
