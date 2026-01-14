
// Types simplified for the construction page
export interface MemeData {
  url: string;
  caption: string;
}

export interface MysteryBox {
  id: string;
  name: string;
  icon: string;
  price: number;
  description: string;
  rarity: string;
  color: string;
}

export interface BrainrotItem {
  id: string;
  name: string;
  image: string;
  rarity: string;
  description: string;
  auraScore: number;
  certificateId: string;
}
