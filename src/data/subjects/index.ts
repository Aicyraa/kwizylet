import type { SubjectMeta } from '../../types/quiz';
import { CLOUD_SUBJECT } from './cloud';
import { DATAMA_SUBJECT } from './datama';
import { MOBPROG_SUBJECT } from './mobprog';
import { PEMBEDS_SUBJECT } from './pembeds';
import { WEBPROG_SUBJECT } from './webprog';

export const DEFAULT_SUBJECT_ID = 'pembeds';

export const SUBJECTS: SubjectMeta[] = [
  PEMBEDS_SUBJECT,
  DATAMA_SUBJECT,
  MOBPROG_SUBJECT,
  WEBPROG_SUBJECT,
  CLOUD_SUBJECT,
];

export function getSubjectById(id: string): SubjectMeta {
  return SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
}
