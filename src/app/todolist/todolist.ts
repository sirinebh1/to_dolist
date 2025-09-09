import { NgFor, NgIf} from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule, NgForm, ValueChangeEvent } from '@angular/forms';
import {NgClass} from '@angular/common';



@Component({
  selector: 'app-todolist',
  imports: [FormsModule, NgFor, NgClass, NgIf],
  standalone: true,  
  templateUrl: './todolist.html',
  styleUrl: './todolist.css'
})
export class Todolist {

  count = signal<number>(1);

  taskArray =[
    {taskName:"watch a tuto", isCompleted: false, isReadOnly: true },
   
  ];

  onSubmit(form: NgForm){
    console.log(form);

    this.taskArray.push(
      {
        taskName: form.controls['newtask'].value,
        isCompleted: false,
        isReadOnly:true
      });
      this.updateCount();
      form.reset();
  }
  updateCount(){
    let arrayLength = this.taskArray.length;
    this.count.update(Value => Value = arrayLength);
  }
  onEdit(index: number){
    this.taskArray[index].isReadOnly=false
  
  }
  onSave(index: number, newTaskName: string){
    this.taskArray[index].taskName = newTaskName;
    this.taskArray[index].isReadOnly=true;

  }

  onDelete(index: number){
    console.log(index);
    this.taskArray.splice(index, 1);

    this.updateCount();
  }
  onCheck(index: number){
    this.taskArray[index].isCompleted = !this.taskArray[index].isCompleted;
    console.log(this.taskArray);

  }

}
