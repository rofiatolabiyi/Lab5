import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private httpClient:HttpClient){}
//imports the angular program for student
  GetStudentData():Observable<any>{
    return this.httpClient.get('https://api.jsonblob.com/019cc30f-879f-7815-b8ab-6b1d3dee6884');
}
//imports the angular program for weather
  GetWeatherData():Observable<any>{
    return this.httpClient.get('https://api.openweathermap.org/data/2.5/weather?q=Galway&appid=6a66416403ed8e5e6e762cb8c261f303');
  }
}
