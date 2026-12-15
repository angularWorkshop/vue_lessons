export interface Row {
  id: string;
  name: string;
  level: 'beginner' | 'advanced';
  score: number;
}

export interface Column {
  key: keyof Row;
  label: string;
  align?: 'left' | 'right';
  format?: (row: Row) => string;
}
