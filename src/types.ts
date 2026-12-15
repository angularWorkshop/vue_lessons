export interface Row {
  id: string;
  name: string;
  level: 'beginner' | 'advanced';
  score: number;
}

// TODO: a column must point at a real field of Row and describe its alignment and formatting.
export interface Column {
  key: string;
  label: string;
  [option: string]: any;
}
