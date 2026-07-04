import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UsersService } from '../../../services/users.service';
import { User } from '../../../interfaces/user';

@Component({
  selector: 'app-modal-form-user',
  templateUrl: './modal-form-user.component.html',
  styleUrl: './modal-form-user.component.scss'
})
export class ModalFormUserComponent {
  healthplans = [
    {
      id: 1,
      desc: 'Plano Enfermaria Básico'
    },
    {
      id: 2,
      desc: 'Plano Enfermaria Intermediário'
    },
    {
      id: 3,
      desc: 'Plano Enfermaria Plus'
    },
  ];

  dentalPlans = [
    {
      id: 1,
      desc: 'Plano Odonto Básico'
    },
    {
      id: 2,
      desc: 'Plano Odonto Intermediário'
    },
    {
      id: 3,
      desc: 'Plano Odonto Plus'
    },
  ];

  formUser: FormGroup;
  editUser: boolean = false;
  
  constructor(
    public dialogRef: MatDialogRef<ModalFormUserComponent>,
    private formBuilder: FormBuilder,
    private userService: UsersService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

ngOnInit() {
this.buildForm();
if(this.data && this.data.name) {
  this.editUser = true;
}
}

// SALVAR USUÁRIO
saveUser() {
  const objUserForm: User = this.formUser.getRawValue();   //Captura os dados em forma de objeto

  if(this.data && this.data.name) {

    //EDITAR USUÁRIO
    this.userService.update(this.data.firebaseId, objUserForm).then(
      (res: any) => {
        alert('Usuário editado com sucesso!');
        this.closeModal();
      })
      .catch(
        err => {
          alert('Houve um erro ao salvar o usuário!');
          console.error(err);
      });

  } else {
    // SALVAR USUÁRIO
    this.userService.addUser(objUserForm).then(
      (res: any) => {
        alert('Usuário salvo com sucesso!');
        this.closeModal();
      })
      .catch(
        err => {
          alert('Houve um erro ao salvar o usuário!');
          console.error(err);
      });
  }

  
}

  buildForm() {       //Cria o formulário
    this.formUser = this.formBuilder.group({
      name: [null, [Validators.required, Validators.minLength(3)]],
      email: [null, [Validators.required, Validators.email]],
      sector: [null, [Validators.required, Validators.minLength(2)]],
      role: [null, [Validators.required, Validators.minLength(2)]],
      healthPlan: [''],
      dentalPlan: [''],
    });

    if(this.data && this.data.name) {
      this.fillForm();                  // check pra ver se tem um data e nome, se tiver chama a funçao para editar (fillForm)
    }
  }

  // PREENCHER FORMULÁRIO PARA EDIÇÃO
  fillForm() {
    this.formUser.patchValue({
      name: this.data.name,
      email: this.data.email,
      sector: this.data.sector,
      role: this.data.role,
      healthPlan: this.data.healthPlan,
      dentalPlan: this.data.dentalPlan,
    });
  }

  closeModal() { this.dialogRef.close() };
}
