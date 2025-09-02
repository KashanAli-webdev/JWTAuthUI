import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { WeatherService } from '../../core/services/weather.service';
import { WeatherForecastDto } from '../../core/models/weather.dto';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],   
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  service = inject(AuthService);
  router = inject(Router);
  weatherService = inject(WeatherService);

  forecasts: WeatherForecastDto[] = [];

  ngOnInit() {
    this.loadWeather();
  }

  loadWeather() {
    this.weatherService.getWeather().subscribe({
      next: (data) => {
        this.forecasts = data.map(f => ({
          ...f
        }));
      },
      error: (err) => console.error('Error fetching weather', err)
    });
  }

  UserSignOut() {
    this.service.SignOut().subscribe({
      next: () => {
        localStorage.clear();
        this.router.navigate(['/']);
      },
      error: (err) => console.error(err)
    });
  }
}
