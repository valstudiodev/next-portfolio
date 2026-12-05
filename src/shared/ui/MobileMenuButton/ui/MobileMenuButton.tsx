'use client'

import { ButtonHTMLAttributes } from "react";

import styles from "./MobileMenuButton.module.scss";

interface MobileMenuButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>,
    'aria-expanded' | 'aria-controls' | 'aria-label' | 'onClick'> {
  isOpen: boolean;
  menuId: string;
  onToggle: () => void;
  openLabel?: string;
  closeLabel?: string;
  className?: string;
}

function MobileMenuButton({
  isOpen,
  menuId,
  onToggle,
  openLabel = 'Open menu',
  closeLabel = 'Close menu',
  className = '',
  ...props
}: MobileMenuButtonProps) {

  const ariaLabel = isOpen ? closeLabel : openLabel

  const combinedClasses = [
    styles.mobileMenuButton,
    isOpen && styles['mobileMenuButton--open'],
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      {...props}
      type="button"
      className={combinedClasses}
      onClick={onToggle}
      aria-label={ariaLabel}
      aria-expanded={isOpen}
      aria-controls={menuId}
    >
      {isOpen ? 'Close' : 'Menu'}
    </button>
  )
}

export default MobileMenuButton;