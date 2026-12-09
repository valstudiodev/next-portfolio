import Link from "next/link";
import './buttonBasic.scss';
import { ButtonBaseProps } from "../model/buttonBasic.types";


function ButtonBasic({
  size = 'regular',
  type = 'button',
  variant = 'primary',
  children,
  leftIcon,
  rightIcon,
  className = '',
  to,
  ...props
}: ButtonBaseProps) {
  const buttonBasic = 'button-basic'

  const combinedClasses = [
    buttonBasic,
    `${buttonBasic}--${size}`,
    `${buttonBasic}--${variant}`,
    `${buttonBasic}--${type}`,
    className
  ].filter(Boolean).join(' ')

  if (type === 'link') {
    return (
      <Link
        href={to ?? '/'}
        className={combinedClasses}
      >
        {leftIcon && (
          <span className={`${buttonBasic}__icon ${buttonBasic}__icon--left`}>
            {leftIcon}
          </span>
        )}
        {children}
        {rightIcon && (
          <span className={`${buttonBasic}__icon ${buttonBasic}__icon--right`}>
            {rightIcon}
          </span>
        )}
      </Link>
    )
  }

  return (
    <button
      type="button"
      className={combinedClasses}
      {...props}
    >
      {leftIcon && (
        <span className={`${buttonBasic}__icon ${buttonBasic}__icon--left`}>
          {leftIcon}
        </span>
      )}
      {children}
      {rightIcon && (
        <span className={`${buttonBasic}__icon ${buttonBasic}__icon--right`}>
          {rightIcon}
        </span>
      )}
    </button>
  );
}

export default ButtonBasic;

