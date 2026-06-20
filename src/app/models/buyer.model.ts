// Shape of a buyer record as returned by the Rails API
export interface Buyer {
  id: number;
  name: string;
  email: string;
  verified: boolean;
  push_token?: string;
}
