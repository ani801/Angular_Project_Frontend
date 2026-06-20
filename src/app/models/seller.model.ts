// Shape of a seller record as returned by the Rails API — no verified flag, existence implies verified
export interface Seller {
  id: number;
  name: string;
  email: string;
}
