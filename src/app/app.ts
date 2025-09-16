import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {HeaderLayout} from './shared/header-layout/header-layout';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderLayout, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
  test_value = {
    name: "ngothang",
    age: 20
  };

  nameBtn = "click me!!"

  clickMessage = ""

  BindingMessage = ""

  clickBtn() {
    console.log("click");
    this.clickMessage = "Toi yeu em"
  }

  deleteBtn() {
    console.log("delete");
    this.clickMessage = ""
  }

  changeInput($event: any) {
    console.log($event.target.value);
  }
}
