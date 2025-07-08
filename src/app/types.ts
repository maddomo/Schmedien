import { from } from 'rxjs';

export type TradeItem = {
  userImageUrl: string | null;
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
  id: number;
  created_at: string;
  text: string;
  tradeitem: TradeItem;
  from_user: User;
  to_user: User;
  tradeitem_id: string;
};

type ChatMessage = {
  from_id: string;
  to_id: string;
  text: string;
  created_at: string;
};

export type Chat = {
  tradeItemId: string;
  tradeItemName: string;
  from_user: User;
  to_user: User;
  messages: ChatMessage[];
  picurl?: string | null;
};

export type newMessage = {
  id: number;
  created_at: string;
  text: string;
  tradeitem_id: string;
  from_id: string;
  to_id: string;
};
