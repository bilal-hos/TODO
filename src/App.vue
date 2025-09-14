<template lang="pug">
div.container.mt-4
  // Add Task Button + Modal encapsulated in TodoInput
  todo-input(
  :editingTask="editingTask"
  @add-todo="addTodo"
  @update-task="updateTodo"
  @hide="editingTask = null"
  ref="todoInput"
)

  // 2 Columns 
  .row.mt-4
    .col-md-6
      h4.text-center Active Tasks
      todo-list(
        :todos="activeTodos"
        emptyMessage="No active tasks"
        @toggle-done="toggleDone"
        @delete-todo="deleteTodo"
        @edit-todo="editTodo"
      )
    .col-md-6
      h4.text-center Completed Tasks
      //pass attributes and props to the component
      todo-list( 
        :todos="completedTodos"
        emptyMessage="No completed tasks"
        @toggle-done="toggleDone"
        @delete-todo="deleteTodo"
        @edit-todo="editTodo"
      )
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";
import TodoList from "./components/TodoList.vue";
import TodoInput from "./components/TodoInput.vue";
import { Todo } from "./types/Todo";

@Component({ components: { TodoList, TodoInput } })
export default class App extends Vue {
  todos: Todo[] = []; // declares a reactive property todos as an array of Todo objects

  get activeTodos() {
    return this.todos.filter((t) => !t.completed);
  }

  get completedTodos() {
    return this.todos.filter((t) => t.completed);
  }

  addTodo(payload: Omit<Todo, "id" | "completed" | "createdAt">) {
    //Omit typescript utility type takes a type and removes specified keys from it
    this.todos.push({
      ...payload,
      id: Date.now(),
      completed: false,
      createdAt: new Date(),
    });
  }
  // ...existing code...
  editingTask: Todo | null = null;
  // ...existing code...
  updateTodo(payload: Todo) {
    const task = this.todos.find((t) => t.id === payload.id);
    if (task) {
      task.title = payload.title;
      task.dueDate = payload.dueDate;
      task.priority = payload.priority;
    }
  }

  toggleDone(id: number) {
    const task = this.todos.find((t) => t.id === id);
    if (task) task.completed = !task.completed;
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter((t) => t.id !== id);
  }

  editTodo(id: number) {
    const task = this.todos.find((t) => t.id === id);
    if (task) {
      this.editingTask = { ...task }; // Use a copy to avoid direct mutation
    }
  }
}
</script>

<style scoped>
/* fade + slide animation */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}
.fade-slide-enter,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
