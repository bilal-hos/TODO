<template lang="pug">
div
  transition-group(name="slide-move" tag="ul" class="list-group")
    todo-item(
      v-for="t in todos"
      :key="t.id"
      :todo="t"
      @toggle-done="$emit('toggle-done', $event)"
      @delete-todo="$emit('delete-todo', $event)"
      @edit-todo="$emit('edit-todo', $event)"
    )
  // Empty state aligned as a list item
  li.list-group-item.text-center.text-muted(v-if="todos.length === 0")
    | {{ emptyMessage }}
</template>

<script lang="ts">
import { Vue, Component, Prop } from "vue-property-decorator";
import TodoItem from "./TodoItem.vue";
import { Todo } from "@/types/Todo";

@Component({
  components: { TodoItem },
})
export default class TodoList extends Vue {
  @Prop({ required: true }) todos!: Todo[];
  @Prop({ required: true }) emptyMessage!: string;
}
</script>

<style scoped>
/* Horizontal slide animation */
.slide-move-enter-active,
.slide-move-leave-active {
  transition: transform 0.8s ease, opacity 0.8s ease;
  position: relative;
}

.slide-move-enter {
  opacity: 0;
  transform: translateX(100px); /* comes in from the right */
}

.slide-move-leave-to {
  opacity: 0;
  transform: translateX(-100px); /* exits to the left */
}

/* Smooth reordering */
.slide-move-move {
  transition: transform 0.8s ease;
}
</style>
