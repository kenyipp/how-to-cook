export type InstallHint = 'prompt' | 'ios' | null;

interface InstallHintInput {
  userAgent: string;
  maxTouchPoints: number;
  // opened from the home screen
  isStandalone: boolean;
  isDismissed: boolean;
  // the browser has handed over an install prompt of its own
  hasPrompt: boolean;
}

export function getInstallHint({ userAgent, maxTouchPoints, isStandalone, isDismissed, hasPrompt }: InstallHintInput): InstallHint {
  if (isStandalone || isDismissed) {
    return null;
  }
  if (hasPrompt) {
    return 'prompt';
  }
  // an iPad says it is a Mac, but a Mac has no touch screen
  const isIos = /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
  return isIos ? 'ios' : null;
}
