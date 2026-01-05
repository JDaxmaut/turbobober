import * as migration_20260105_102900 from './20260105_102900';

export const migrations = [
  {
    up: migration_20260105_102900.up,
    down: migration_20260105_102900.down,
    name: '20260105_102900'
  },
];
