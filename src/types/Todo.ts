export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
  dueDate: Date;
  priority: "Low" | "Medium" | "High";
}
