import type { SubjectMeta } from '../../types/quiz';
import { DECKS, PEMBEDS_QUESTIONS } from '../pembedsQuestions';

export const PEMBEDS_SUBJECT: SubjectMeta = {
  id: 'pembeds',
  code: 'PEMBEDS',
  name: 'Embedded Systems & Robotics',
  shortName: 'PEMBEDS',
  description:
    'Week 1 (Introduction to Robotics), Week 2 (The Arduino Development Board), Week 3 (Embedded Systems), Week 4-5 (Arduino Uno with 7-Segment Display), and Week 6 (Arduino Uno with HC-SR04 Ultrasonic Sensor & LEDs)',
  decks: DECKS,
  questions: PEMBEDS_QUESTIONS.map((q) => ({ ...q, subjectId: 'pembeds' })),
};
