import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Todos } from './_services/todos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('teste_unitario');

  constructor(private todosService: Todos) {}

  ngOnInit(): void {
    this.todosService.getTodos().subscribe((todos) => {
      console.log(todos);
    });

    this.todosService.getById(1).subscribe((todo) => {
      console.log(todo);
    });
  }
}
