export interface Journey {
  id: number;
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  category: string;
  logo?: string;
  current?: boolean;
}
