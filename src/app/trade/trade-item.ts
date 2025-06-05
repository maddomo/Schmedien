export class TradItems {
  public trade_id: number;
  public user_id: number;
  public user_pic_id: number;
  public username: string;
  public firstname: string;
  public lastname: string;
  public media_id: number;
  public media_title: string;

  constructor(
    trade_id: number,
    user_id: number,
    username: string,
    user_pic_id: number,
    firstname: string,
    lastname: string,
    media_id: number,
    media_title: string
  ) {
    this.trade_id = trade_id;
    this.user_id = user_id;
    this.username = username;
    this.user_pic_id = user_pic_id;
    this.firstname = firstname;
    this.lastname = lastname;
    this.media_id = media_id;
    this.media_title = media_title;
  }
}
