class SettingsDTO {
  language: string;
  rest_time: string;
  work_time: string;

  constructor({ work_time, rest_time, language }: SettingsDTO) {
    this.language = language;
    this.work_time = work_time;
    this.rest_time = rest_time;
  }
}

export default SettingsDTO;
