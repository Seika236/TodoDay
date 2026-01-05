class LanguageDTO {
  id: string;
  name: string;

  constructor({ name, id }: LanguageDTO) {
    this.id = id;
    this.name = name;
  }
}

export default LanguageDTO;
