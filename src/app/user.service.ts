
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
 
 
const BASE_URL="http://localhost:8080";
 
 
@Injectable({
  providedIn: 'root'
})
export class UserService {
 
  constructor(private http:HttpClient) { }


addUser(userData:any):Observable<any>{
  return this.http.post(BASE_URL+`/addNewUser`,userData);
}


getAllUsers():Observable<any>{
  return this.http.get(BASE_URL+`/getAllUsers`);
}

getUserById(id:number):Observable<any>{
  return this.http.get(BASE_URL+`/getUserById/${id}`);
}

deleteUserById(id: number): Observable<any> {
  return this.http.delete(BASE_URL + `/deleteUserById/${id}`,{ responseType: 'text' });
}
 
}
 
