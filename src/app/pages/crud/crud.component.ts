import { Component, ViewChild } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { User } from '../../interfaces/user';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ModalViewUserComponent } from './modal-view-user/modal-view-user.component';
import { ModalFormUserComponent } from './modal-form-user/modal-form-user.component';

@Component({
  selector: 'app-crud',
  templateUrl: './crud.component.html',
  styleUrl: './crud.component.scss'
})
export class CrudComponent {
  dataSource: any;
  listUsers: User[] = [];
  
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  
  displayedColumns: string[] = ['id', 'name', 'email', 'role', 'benefits', 'action'];

  constructor(
    private usersService: UsersService,
    public dialog: MatDialog,
  ) {
    this.dataSource = new MatTableDataSource<any>(this.listUsers);
  }
  
  ngOnInit() {
    this.getlistUsers()
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  //FUNÇÕES DOS USUÁRIOS
  getlistUsers() {
    this.usersService.getAllUsers().subscribe({
        next: (res: any) => {
          // console.log('Lista usuários firebase', res);
          this.listUsers = res;
          this.dataSource = new MatTableDataSource<any>(this.listUsers);   //dataSource manteve o tipo any, mas agr com os valores de listUsers
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
          this.paginator._intl.itemsPerPageLabel="Itens por página";
        },
        error: (err) => {
          console.log(err);
        }
    });
  }

  deleteUser(firebaseId: string) {
    this.usersService.deleteUser(firebaseId).then(
      (res: any) => {
        alert('Usuário excluído com sucesso!');
      })
      .catch(
        err => {
          alert('Houve um erro ao excluir o usuário!');
          console.error(err);
      });
  }
  //FIM DAS FUNÇÕES DOS USUÁRIOS
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  
  // LOGICA DO MODAL
  openModalViewUser(user: User) {
    this.dialog.open(ModalViewUserComponent, {
      width: '700px',
      height: '330px',
      data: user,
    })
  }
  
  openModalAddUser() {
    this.dialog.open(ModalFormUserComponent, {
      width: '700px',
      height: '400px',
    }).afterClosed().subscribe(() => this.getlistUsers()); //isso deixa a aplicaçao atualizada em tempo real, quando fechar o modal será computado na hora, pra n ter F5 etc
  }
  
  openModalEditUser(user: User) {
    this.dialog.open(ModalFormUserComponent, {
      width: '700px',
      height: '400px',
      data: user,
    }).afterClosed().subscribe(() => this.getlistUsers());
  }
}
