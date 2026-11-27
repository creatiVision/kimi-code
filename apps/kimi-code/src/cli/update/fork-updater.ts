import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const KNOWN_FORK_UPDATE_SCRIPT_PATHS = [
  '/media/xchg/ai-tools-data/kimi-skills/update-kimi-code/bin/kimi-fork-update.sh',
  '/media/xchg/ai-tools-data/skillshub/update-kimi-code/bin/kimi-fork-update.sh',
  '/media/sdc2-2tb-work-privat-xchg/00_Work/002_cv-projects/cv_ai_kimi-code-cli-fork/scripts/kimi-fork-update.sh',
  '/media/work-data/002_cv-projects/cv_ai_kimi-code-cli-fork/scripts/kimi-fork-update.sh',
];

export function resolveForkUpdateScript(env: NodeJS.ProcessEnv = process.env): string | undefined {
  const envPath = env['KIMI_FORK_UPDATE_SCRIPT']?.trim();
  if (envPath && envPath.length > 0 && existsSync(envPath)) {
    return resolve(envPath);
  }

  for (const candidate of KNOWN_FORK_UPDATE_SCRIPT_PATHS) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }

  return undefined;
}

export function isForkManagedInstall(env: NodeJS.ProcessEnv = process.env): boolean {
  return resolveForkUpdateScript(env) !== undefined;
}
