import type { FileRejection } from './file-upload.types';

const BYTE_UNITS = ['B', 'KB', 'MB', 'GB', 'TB'] as const;

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return '0 B';
  }

  const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), BYTE_UNITS.length - 1);
  const value = bytes / 1024 ** exponent;
  const formatted = value >= 10 || exponent === 0 ? Math.round(value) : Number(value.toFixed(1));

  return `${formatted} ${BYTE_UNITS[exponent]}`;
}

export function getFileKey(file: File): string {
  return `${file.name}-${file.size}-${file.lastModified}`;
}

function parseAcceptTokens(accept?: string): string[] {
  if (!accept || !accept.trim()) {
    return [];
  }

  return accept
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
}

function matchesAcceptTokens(file: File, tokens: readonly string[]): boolean {
  if (tokens.length === 0) {
    return true;
  }

  const fileName = file.name.toLowerCase();
  const mimeType = file.type.toLowerCase();

  return tokens.some((token) => {
    if (token.startsWith('.')) {
      return fileName.endsWith(token);
    }

    if (token.endsWith('/*')) {
      return mimeType.startsWith(token.slice(0, -1));
    }

    return mimeType === token;
  });
}

export function matchesAccept(file: File, accept?: string): boolean {
  return matchesAcceptTokens(file, parseAcceptTokens(accept));
}

export interface ValidateFilesOptions {
  readonly existing: readonly File[];
  readonly incoming: readonly File[];
  readonly accept?: string;
  readonly maxSize?: number;
  readonly maxFiles?: number;
  readonly multiple: boolean;
}

export interface ValidateFilesResult {
  readonly accepted: File[];
  readonly rejected: FileRejection[];
}

function getFileRejection(
  file: File,
  options: {
    readonly acceptTokens: readonly string[];
    readonly maxSize?: number;
    readonly maxFiles?: number;
    readonly multiple: boolean;
  },
  acceptedCount: number,
  currentCount: number,
): FileRejection | null {
  if (!options.multiple && acceptedCount >= 1) {
    return { file, reason: 'too-many-files', message: 'Only one file can be selected.' };
  }

  if (!matchesAcceptTokens(file, options.acceptTokens)) {
    return {
      file,
      reason: 'file-invalid-type',
      message: `"${file.name}" is not an accepted file type.`,
    };
  }

  if (options.maxSize !== undefined && file.size > options.maxSize) {
    return {
      file,
      reason: 'file-too-large',
      message: `"${file.name}" exceeds the ${formatBytes(options.maxSize)} limit.`,
    };
  }

  if (options.maxFiles !== undefined && currentCount >= options.maxFiles) {
    return {
      file,
      reason: 'too-many-files',
      message: `Maximum of ${options.maxFiles} file${options.maxFiles === 1 ? '' : 's'} allowed.`,
    };
  }

  return null;
}

export function validateFiles({
  existing,
  incoming,
  accept,
  maxSize,
  maxFiles,
  multiple,
}: Readonly<ValidateFilesOptions>): ValidateFilesResult {
  const accepted: File[] = [];
  const rejected: FileRejection[] = [];
  const existingKeys = new Set(existing.map((f) => getFileKey(f)));
  const checkOptions = {
    acceptTokens: parseAcceptTokens(accept),
    maxSize,
    maxFiles,
    multiple,
  };

  let currentCount = multiple ? existing.length : 0;

  for (const file of incoming) {
    const rejection = getFileRejection(file, checkOptions, accepted.length, currentCount);

    if (rejection) {
      rejected.push(rejection);
      continue;
    }

    const key = getFileKey(file);

    if (multiple && existingKeys.has(key)) {
      continue;
    }

    existingKeys.add(key);
    accepted.push(file);
    currentCount += 1;
  }

  return { accepted, rejected };
}
