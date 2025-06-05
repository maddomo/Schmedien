import { Injectable } from '@angular/core';
import { TradItems } from './trade-item';

@Injectable({
  providedIn: 'root',
})
export class TradeService {
  /* dummy */
  private tradeList: TradItems[] = [
    new TradItems(
      1,
      1234,
      'user1',
      3,
      'Max',
      'Mustermann',
      1,
      'Der Herr der Ringe'
    ),
    new TradItems(2, 8742, 'user2', 3, 'Sophie', 'Schneider', 2, '1984'),
    new TradItems(
      3,
      3498,
      'user3',
      2,
      'Tom',
      'Maier',
      3,
      'Harry Potter und der Stein der Weisen'
    ),
    new TradItems(
      4,
      4621,
      'user4',
      4,
      'Anna',
      'Fischer',
      1,
      'Der Herr der Ringe'
    ),
    new TradItems(5, 7910, 'user5', 5, 'Lukas', 'Keller', 2, '1984'),
    new TradItems(
      6,
      2341,
      'user6',
      6,
      'Maria',
      'Neumann',
      3,
      'Harry Potter und der Stein der Weisen'
    ),
    new TradItems(
      7,
      6587,
      'user7',
      7,
      'Jonas',
      'Becker',
      1,
      'Der Herr der Ringe'
    ),
  ];
  constructor() {}

  getTradeList(media_id: number): TradItems[] {
    return this.tradeList.filter((item) => item.media_id === media_id);
  }
}
