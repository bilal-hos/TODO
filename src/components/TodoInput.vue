<template lang="pug">
div
  // Add button (only shows for Add mode)
  button.btn.btn-primary(v-if="!editing" @click="$bvModal.show('task-modal')") Add Task

  // Modal Form (used for Add & Edit)
  //- b-modal#task-modal(title=modalTitle @ok="submitTask")
  b-modal#task-modal(title=modalTitle @ok="submitTask" @hidden="$emit('hide')")
    form(@submit.stop.prevent="submitTask")
      div.form-group
        label Task Title
        input.form-control(type="text" v-model="taskTitle" placeholder="Enter task...")
      div.form-group
        label Due Date
        input.form-control(type="date" v-model="taskDueDate")
      div.form-group
        label Priority
        select.form-control(v-model="taskPriority")
          option(value="Low") Low
          option(value="Medium") Medium
          option(value="High") High
</template>

<script lang="ts">
import { Vue, Component, Prop, Watch } from "vue-property-decorator";
import { Todo } from "../types/Todo";

@Component
export default class TodoInput extends Vue {
  @Prop() editingTask?: Todo; // optional prop for editing
  editing = false;

  taskTitle = "";
  taskDueDate = "";
  taskPriority: "Low" | "Medium" | "High" = "Low";

  get modalTitle() {
    return this.editing ? "Edit Task" : "Add New Task";
  }

  @Watch("editingTask", { immediate: true })
  onEditingTaskChanged(newVal: Todo | undefined) {
    if (newVal) {
      this.editing = true;
      this.taskTitle = newVal.title;
      this.taskDueDate = newVal.dueDate.toISOString().substr(0, 10);
      this.taskPriority = newVal.priority;
      this.$bvModal.show("task-modal");
    } else {
      this.editing = false;
      this.taskTitle = "";
      this.taskDueDate = "";
      this.taskPriority = "Low";
    }
  }

  submitTask() {
    if (!this.taskTitle.trim() || !this.taskDueDate) return;

    const payload = {
      title: this.taskTitle.trim(),
      dueDate: new Date(this.taskDueDate),
      priority: this.taskPriority,
    };

    if (this.editing && this.editingTask) {
      this.$emit("update-task", { ...payload, id: this.editingTask.id });
    } else {
      this.$emit("add-todo", payload);
    }

    this.$bvModal.hide("task-modal");
    this.editing = false;
  }
}
</script>
