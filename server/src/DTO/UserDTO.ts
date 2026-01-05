class UserDTO {
  email: string;
  password: string;
  name: string;

  constructor({ email, password, name }: UserDTO) {
    this.email = email;
    this.password = password;
    this.name = name;
  }
}

export default UserDTO;
