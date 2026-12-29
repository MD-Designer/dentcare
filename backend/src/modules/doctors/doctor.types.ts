export interface IDoctor {
  name: string;
  specialty: string;
  rating?: number | undefined;
  avatar?: {
    url?: string;
    fileId?: string;
  };
}
