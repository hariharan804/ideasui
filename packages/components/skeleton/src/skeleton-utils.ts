const DIMENSION_KEYWORDS: Readonly<Record<string, string>> = {
  auto: 'auto',
  full: '100%',
  screen: '100vw',
  svh: '100svh',
  lvh: '100lvh',
  dvh: '100dvh',
  min: 'min-content',
  max: 'max-content',
  fit: 'fit-content',
  px: '1px',
};

const FRACTION_REGEX = /^(\d+)\/(\d+)$/;

function isNumericToken(value: string): boolean {
  if (value.length === 0) {
    return false;
  }

  let hasDot = false;

  for (const ch of value) {
    if (ch === '.') {
      if (hasDot) {
        return false;
      }
      hasDot = true;
    } else if (ch < '0' || ch > '9') {
      return false;
    }
  }

  return value !== '.';
}

/**
 * Resolves a Tailwind spacing token, fraction, keyword, or CSS length into a
 * valid inline CSS dimension so Tailwind v4 production builds never purge it.
 */
export function resolveSkeletonDimension(
  value: string | undefined,
  axis: 'width' | 'height' | 'gap' = 'width',
): string | undefined {
  if (!value) {
    return undefined;
  }

  if (value === 'screen') {
    return axis === 'height' ? '100vh' : '100vw';
  }

  const keyword = DIMENSION_KEYWORDS[value];

  if (keyword) {
    return keyword;
  }

  const fraction = FRACTION_REGEX.exec(value);

  if (fraction) {
    const numerator = Number(fraction[1]);
    const denominator = Number(fraction[2]);

    if (denominator > 0) {
      return `${(numerator / denominator) * 100}%`;
    }
  }

  if (isNumericToken(value)) {
    return `calc(var(--spacing, 0.25rem) * ${value})`;
  }

  return value;
}
