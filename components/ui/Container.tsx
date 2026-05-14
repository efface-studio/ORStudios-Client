import { type HTMLAttributes } from 'react';

type ContainerProps = HTMLAttributes<HTMLDivElement>;

export function Container({ className = '', ...rest }: ContainerProps) {
  return <div className={`container-site ${className}`} {...rest} />;
}
