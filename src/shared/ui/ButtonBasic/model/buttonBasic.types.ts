import { LinkProps } from "next/link";
import { ButtonHTMLAttributes } from "react";

export type ButtonSize = 'large' | 'regular' | 'small'

export type ButtonBaseType = 'button' | 'link' | 'reset' | 'submit' | 'desabled'

export type ButtonVariant = 'primary' | 'secondary'

export type ButtonBaseProps = {
  size?: ButtonSize;
  type?: ButtonBaseType;
  className?: string;
  children?: React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: ButtonVariant;
  icon?: React.ReactNode;
  to?: LinkProps['href'];
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'className' | 'children'>;