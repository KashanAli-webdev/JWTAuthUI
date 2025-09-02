import { Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { Constant } from '../constants/constant';
import { WeatherForecastDto } from '../models/weather.dto';

@Injectable({ providedIn: 'root' })

export class WeatherService {
  constructor(private http: HttpClient) { }

  private baseUrl = environment.apiUrl + Constant.MODULE_NAME.WEATHER;

  getWeather(): Observable<WeatherForecastDto[]> {
    return this.http.get<WeatherForecastDto[]>(this.baseUrl);
  }
}
