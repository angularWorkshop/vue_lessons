import { useCollection } from '../../src/useCollection';
import type { CollectionStatus } from '../../src/useCollection';

interface Course {
  id: string;
  title: string;
  lessons: number;
}

const courses = useCollection<Course>(async () => []);

export const lessons: number = courses.items.value[0].lessons;
export const found: Course | undefined = courses.findById('c1');
export const status: CollectionStatus = courses.status.value;
export const message: string | null = courses.error.value;

const inferred = useCollection(async () => [{ id: 'a1', name: 'Nina' }]);
export const name: string = inferred.items.value[0].name;

// @ts-expect-error items keep the Course type: lessons is a number
export const lessonsText: string = courses.items.value[0].lessons;

// @ts-expect-error a Course has no name
export const noName = courses.items.value[0].name;

// @ts-expect-error findById may return undefined
export const surelyFound: Course = courses.findById('c1');

// @ts-expect-error status is one of four values
courses.status.value = 'done';

// @ts-expect-error the error is a string or null
courses.error.value = 404;

// @ts-expect-error every item needs a string id
useCollection(async () => [{ title: 'No id' }]);
