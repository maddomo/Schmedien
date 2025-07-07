export type TradeItem = {
  id: string;
  created_at: string;
  mediaId: string;
  userId: string;
  Medium: Medium;
  User: User;
  desiredMediaId: string[] | null;
  state: number;
};
export type Medium = {
  id: string;
  title: string;
  picurl: string | null;
  mediatype: string;
  releasedate: string;
  genre: string;
  description: string;
  Author: Author;
};

export type OfferData = {
  medium: Medium;
  state: number;
  desiredMediaId: string[] | null;
};

type User = {
  id: string;
  username: string;
};
type Author = {
  id: number;
  firstname: string;
};

export type Message = {
  id: string;
  created_at: string;
  text: string;
  tradeitem_id: string;
  to_id: string;
  from_id: string;
};
