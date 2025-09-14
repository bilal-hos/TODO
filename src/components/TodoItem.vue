<template lang="pug">
li.list-group-item.d-flex.justify-content-between.align-items-center(:class="dueClass")
  div
    span.font-weight-bold {{ todo.title }}
    small.d-block.text-muted Due: {{ formatDate(todo.dueDate) }}
    span.badge.ml-2(:class="priorityClass") {{ todo.priority }}
  div.btn-group
    button.btn.btn-success.btn-sm(@click="$emit('toggle-done', todo.id)") {{ todo.completed ? 'Undo' : 'Done' }}
    button.btn.btn-info.btn-sm(@click="$emit('edit-todo', todo.id)" v-if="!todo.completed") Edit
    button.btn.btn-danger.btn-sm(@click="$emit('delete-todo', todo.id)") Delete
</template>

<script lang="ts">
import { Vue, Component, Prop } from "vue-property-decorator";
import { Todo } from "../types/Todo";

@Component
export default class TodoItem extends Vue {
  @Prop({ required: true }) todo!: Todo;

  get dueClass() {
    const now = new Date();
    const diff = this.todo.dueDate.getTime() - now.getTime();
    const oneDay = 24 * 60 * 60 * 1000;
    return diff < oneDay && diff > 0 && !this.todo.completed
      ? "list-group-item-danger"
      : "";
  }

  get priorityClass() {
    switch (this.todo.priority) {
      case "High":
        return "badge-danger";
      case "Medium":
        return "badge-warning";
      case "Low":
        return "badge-secondary";
      default:
        return "badge-secondary";
    }
  }

  formatDate(date: Date) {
    return date.toLocaleDateString();
  }
}
</script>
