import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'todoWithD';
  msgFromChild !:string
  msgFromChild1 !:string
   msgFromChild2 !:string
   msgFromChild3 !:string
   msgFromChild4 !: string


  getMsg(val:string){
    this.msgFromChild = val
  }

  getMsg1(val:string){
     this.msgFromChild1 = val
  }
 
  getMsg2(val:string){
    this.msgFromChild2 = val
  }

  getMsg3(val:string){
    this.msgFromChild3 = val
  }

  getMsg4(val:string){
    this.msgFromChild4 = val
  }

}
