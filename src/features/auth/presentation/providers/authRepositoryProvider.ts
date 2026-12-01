import { api } from '@/config/http/axios';
import { AuthDatasourceImpl } from '../../infrastructure/datasources/AuthDatasourceImpl';
import { AuthRepositoryImpl } from '../../infrastructure/repositories/AuthRepositoryImpl';
import { AuthProvider } from './AuthProvider';

const datasource = new AuthDatasourceImpl(api);
const repository = new AuthRepositoryImpl(datasource);

export const authRepositoryProvider = new AuthProvider(repository);
