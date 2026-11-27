/** Tiny className joiner: cn('btn', isActive && 'active') -> "btn active" */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
