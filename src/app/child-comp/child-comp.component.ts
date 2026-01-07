import { outputAst } from '@angular/compiler';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-child-comp',
  templateUrl: './child-comp.component.html',
  styleUrls: ['./child-comp.component.scss']
})
export class ChildCompComponent implements OnInit {

  Msg = "Yes, I will work hard !!!"
  Msg1="I can do it"
  color="my favourite color is a black"
  sport="my favourite sport is a chess"
  movie="my favourite movie is sanam teri kasam"

 @Output() emitColor = new EventEmitter<string>()
 @Output() emitMsg1 =new EventEmitter<string>()
 @Output() emitMsg = new EventEmitter<string>()
 @Output() emitSport = new EventEmitter<string>()
 @Output() emitMovie = new EventEmitter<string>()


  constructor() { }


  ngOnInit(): void {
    // this.emitMsg.emit(this.Msg)
  }

  sendMsg(){
    this.emitMsg.emit(this.Msg)
  }

  sendMsg1(){
    this.emitMsg1.emit(this.Msg1)
  }

  sendMsg2(){
    this.emitColor.emit(this.color)
  }

  sendMsg3(){
    this.emitSport.emit(this.sport)
  }

  sendMsg4(){
    this.emitMovie.emit(this.movie)
  }

}
