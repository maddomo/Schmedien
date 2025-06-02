export class TradItems {
  public trade_id: number;
  public user_id: number;
  public username: string;
  public firstname: string;
  public lastname: string;
  public book_id: number;
  public book_title: string;

  constructor(
    trade_id: number,
    user_id: number,
    username: string,
    firstname: string,
    lastname: string,
    book_id: number,
    book_title: string
  ) {
    this.trade_id = trade_id;
    this.user_id = user_id;
    this.username = username;
    this.firstname = firstname;
    this.lastname = lastname;
    this.book_id = book_id;
    this.book_title = book_title;
  }
}
