class TodoDTO {
  title: string;
  description: string;
  deadline_at: number | null;
  group?: string | undefined;

  constructor({ title, description, deadline_at = null, group }: TodoDTO) {
    this.title = title;
    this.description = description;
    this.deadline_at = deadline_at;
    this.group = group;
  }
}

export default TodoDTO;
