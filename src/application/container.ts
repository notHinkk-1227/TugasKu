import { SessionRepository, TaskRepository } from '@/domain/ports';
import { addDays as day } from '@/domain/date';
import { Task, TaskFactory } from '@/domain/task';
import { LocalStorageTaskRepository } from '@/infra/repositories';
import { LocalStorageSessionRepository } from '@/infra/sessionRepositories';
import { EventBus } from './eventBus';
import { Feedback, TaskService } from './taskService';

export const seedTasks = (): Task[] => [
  TaskFactory.create({ title: 'Laporan IMK Modul 10', due: day(3), priority: 3 }, 2),
  TaskFactory.create({ title: 'Latihan soal Basis Data', due: day(6), priority: 2 }),
  TaskFactory.create({ title: 'Rangkum bab Jaringan', due: day(-1), priority: 1 }, 3),
  TaskFactory.create({ title: 'Kuis Pemrograman Web', due: day(-2), priority: 3 }),
];

export interface Container { service: TaskService; bus: EventBus<Feedback>; sessions: SessionRepository }

/** Composition root + Singleton: satu-satunya tempat dependensi konkret dirangkai (DIP). */
export function createContainer(
  repo: TaskRepository = new LocalStorageTaskRepository(),
  sessions: SessionRepository = new LocalStorageSessionRepository(),
): Container {
  const bus = new EventBus<Feedback>();
  return { bus, sessions, service: new TaskService(repo, bus, seedTasks) };
}
let instance: Container | null = null;
export const getContainer = () => (instance ??= createContainer());
