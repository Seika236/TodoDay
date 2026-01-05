export interface ContextOption {
  name: string;
  action: (id: string) => void;
}

export interface CoordsType {
  top: number;
  left: number;
}
