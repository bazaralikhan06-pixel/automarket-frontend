
export type CarResponse = {
  id?: number;
  brand: string;
  model: string;
  color: string;
  registrationNumber: string;
  modelYear: number;
  price: number;
  imageUrl?: string;
  _links: {
    self: {
      href: string;
    };
    car: {
      href: string;
    };
    owner?: {
      href: string;
    };
  };
};

export type Car = {
  brand: string;
  model: string;
  color: string;
  registrationNumber: string;
  modelYear: number;
  price: number;
  imageUrl?: string;
};

export type CarEntry = {
  car: Car;
  url: string;
};
