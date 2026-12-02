import type { ComponentType, SVGProps } from 'react';

declare const brand: {
  Logo: ComponentType<SVGProps<SVGSVGElement>>;
  LogoMark: ComponentType<SVGProps<SVGSVGElement>>;
  ascii: readonly string[];
};
export default brand;
