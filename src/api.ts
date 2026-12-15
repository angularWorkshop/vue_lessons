export interface Course {
  id: string;
  title: string;
  lessons: number;
}

export interface Author {
  id: string;
  name: string;
}

const failing = new Set<string>();

export function failNext(name: 'courses' | 'authors') {
  failing.add(name);
}

export async function fetchCourses(): Promise<Course[]> {
  if (failing.delete('courses')) throw new Error('Courses are unavailable');
  return [
    { id: 'c1', title: 'Vue Intro', lessons: 12 },
    { id: 'c2', title: 'Pinia', lessons: 6 },
  ];
}

export async function fetchAuthors(): Promise<Author[]> {
  if (failing.delete('authors')) throw new Error('Authors are unavailable');
  return [{ id: 'a1', name: 'Nina' }];
}
