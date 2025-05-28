export class Card {
  [key: string]: any;

  id: number;
  title: string;
  description?: string;
  tag?: string[];
  review?: number;
  type: string;

  constructor(
    id: number,
    title: string,
    type: string,
    description?: string,
    tag?: string[],
    review?: number
  ) {
    this.id = id;
    this.title = title;
    this.type = type;
    this.description = description;
    this.tag = tag;
    this.review = review;
  }
}
