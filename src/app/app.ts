import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DataService } from './data-service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
//implementing onInit method
export class App implements OnInit{
  //students and weather array
  students:any[]=[];
  weather:any[]=[]
  temperature:string ="";
 constructor(private dataService:DataService){}

 ngOnInit():void{
  this.dataService.GetStudentData().subscribe(
    (data)=>{
      //prints student to console
      this.students = data.students;
      console.log(this.students);}
  );

  this.dataService.GetWeatherData().subscribe(
    (data)=>{
      //prints weather and tempterature to console
      this.weather = data.weather;
      this.temperature=(data.main.temp-270).toFixed(2).toString();
      console.log(this.weather);}
  )
 }
}
