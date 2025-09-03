import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('counter_app');
  count = 0;

  //Count ++ function
  handleIncrement() {
    this.count = this.count + 1;
  }

  //Count -- function
  handleDecrement() {
    this.count = this.count - 1;
  }

  //Resetcfunction
  handleReset() {
    this.count = 0;
  }

  //FROM THE ABOVE THREE FUNCTION THIS IS ONE FUNCTION DOING ALL THE ABOVE THREE
  handleCounter(val: string) {
    if (val == 'minus') {
      if(this.count > 0) {
        this.count = this.count - 1;
      }
    } else if (val == 'plus') {
      this.count = this.count + 1;
    } else {
      this.count = 0;
    }
  }
}
