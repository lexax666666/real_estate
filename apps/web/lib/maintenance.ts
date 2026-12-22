export const MAINTENANCE_PATH = '/maintenance';

const MAINTENANCE_OFF_VALUE = 'false';

/**
 * Maintenance mode is on by default. It is off only when the
 * MAINTENANCE_MODE environment variable is set to "false".
 */
export function isMaintenanceMode(flag: string | undefined): boolean {
  return flag?.trim().toLowerCase() !== MAINTENANCE_OFF_VALUE;
}
