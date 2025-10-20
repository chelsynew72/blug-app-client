declare module 'lucide-react' {
  import * as React from 'react';

  export interface IconProps extends React.SVGProps<SVGSVGElement> {
    size?: number | string;
    color?: string;
    strokeWidth?: number | string;
    absoluteStrokeWidth?: boolean;
  }

  export type Icon = React.FC<IconProps>;

  export const Calendar: Icon;
  export const User: Icon;
  export const Eye: Icon;
  export const ArrowRight: Icon;
  export const Search: Icon;
  // add more icons here if you use them
}
