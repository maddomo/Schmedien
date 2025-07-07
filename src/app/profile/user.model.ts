// Modell für das Benutzerprofil
export class User {
  id: string;
  createdat: string; // Alternativ: Date, wenn du direkt parst
  email: string;
  username: string;
  firstname: string;
  lastname: string;
  usersettings: boolean;

  constructor(
    id: string,
    createdat: string,
    email: string,
    username: string,
    firstname: string,
    lastname: string,
    usersettings: boolean
  ) {
    this.id = id;
    this.createdat = createdat;
    this.email = email;
    this.username = username;
    this.firstname = firstname;
    this.lastname = lastname;
    this.usersettings = usersettings;
  }
}
