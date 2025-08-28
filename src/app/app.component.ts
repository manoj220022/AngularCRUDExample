import { Component, OnInit } from '@angular/core';
 
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from './user.service';
import { CommonModule } from '@angular/common';

 
@Component({
  selector: 'app-root',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
 
  myReactiveForm!: FormGroup<any>;

users:any[]=[];
userwithid:any;
 
 
constructor(private userService:UserService)
{
 
}
 
 
  ngOnInit(): void {
    this.myReactiveForm = new FormGroup(
      {
        name: new FormControl('', [Validators.required]),
 
        email: new FormControl('', [Validators.required])
 
      }
    );
  }
 
getAll(){
  this.userService.getAllUsers().subscribe(res=>
  {
    this.users=res;
  }
  )
}


getUserById(id:number){
  this.userService.getUserById(id).subscribe(res=>
  {
    this.userwithid = res;
  }
  )
}


deleteUserById(id: number) {
  this.userService.deleteUserById(id).subscribe(res => {
    console.log("User deleted:", res);
    
    this.getAll();
  });
}


  onSubmitForm() {
    if (this.myReactiveForm.valid) {
      this.userService.addUser(this.myReactiveForm.value).subscribe((res=>
      {
        this.myReactiveForm.reset();
      }
      ))
     
    }
  }
 
}