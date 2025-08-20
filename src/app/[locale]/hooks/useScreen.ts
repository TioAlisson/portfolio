import { useEffect, useState } from 'react';

export default function useBreakpointMatch(breakpoint: number, operator: 'min' | 'max' = 'max'): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      const width = window.innerWidth;
      setMatches(operator === 'max' ? width < breakpoint : width >= breakpoint);
    };

    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, [breakpoint, operator]);

  return matches;
}
