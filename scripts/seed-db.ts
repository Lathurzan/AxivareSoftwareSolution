import { ProjectCategory, BlogCategory } from '../shared/src/enums';

async function seedDatabase() {
  // Database Seeding Logic for Enterprise Environment
  console.log('Seeding initial enterprise projects and blogs...');
}

seedDatabase().catch((err) => {
  console.error('Database seeding failed:', err);
});
