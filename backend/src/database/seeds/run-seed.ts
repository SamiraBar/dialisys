import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { dataSourceOptions } from '../../config/database.config';
import { seedDictionaries } from './dictionary-seeds';

async function runSeeds() {
  const dataSource = new DataSource(dataSourceOptions);
  
  try {
    await dataSource.initialize();
    console.log('📦 Database connected');

    await seedDictionaries(dataSource);
    
    console.log('✅ All seeds completed successfully');
  } catch (error) {
    console.error('❌ Error running seeds:', error);
    process.exit(1);
  } finally {
    await dataSource.destroy();
  }
}

runSeeds();