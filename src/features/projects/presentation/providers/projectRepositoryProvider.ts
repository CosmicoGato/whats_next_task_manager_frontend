import { api } from '@/config/http/axios';
import { ProjectDatasourceImpl } from '../../infrastructure/datasources/ProjectDatasourceImpl';
import { ProjectRepositoryImpl } from '../../infrastructure/repositories/ProjectRepositoryImpl';

const datasource = new ProjectDatasourceImpl(api);

export const projectRepositoryProvider = new ProjectRepositoryImpl(datasource);
