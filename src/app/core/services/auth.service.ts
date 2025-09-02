import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Constant } from "../constants/constant";
import { environment } from "../../../environments/environment.development";
import { SignInDto, SignUpDto } from "../models/auth.dto";

@Injectable({
  providedIn: 'root',
})

export class AuthService {
  constructor(private http: HttpClient) { }

  private baseUrl = environment.apiUrl + Constant.MODULE_NAME.USER_AUTH;

  SignIn(dto: SignInDto) {
    const requestUrl = this.baseUrl + Constant.REQUEST_NAME.LOGIN;
    return this.http.post(requestUrl, dto);
  }

  SignUp(dto: SignUpDto) {
    const requestUrl = this.baseUrl + Constant.REQUEST_NAME.REGISTER;
    return this.http.post(requestUrl, dto);
  }

  SignOut() {
    const requestUrl = this.baseUrl + Constant.REQUEST_NAME.LOGOUT;
    return this.http.post(requestUrl, null);
  }
}