export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string | number;
    other?: {
      'official-artwork'?: {
        front_default: string | number;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  height: number;
  weight: number;
  base_experience: number;
  stats?: Array<{
    stat: { name: string };
    base_stat: number;
  }>;
  abilities?: Array<{
    ability: { name: string };
    is_hidden: boolean;
  }>;
  moves?: Array<{
    move: { name: string };
  }>;
  forms?: Array<{
    name: string;
  }>;
}
