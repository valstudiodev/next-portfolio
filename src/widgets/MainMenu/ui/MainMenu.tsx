'use client'

import styles from "./MainMenu.module.scss";
import { navigationItems } from "@/shared/config/navigation";
// import { useTranslations } from "next-intl";
import { ButtonBasic } from "@/shared/ui/ButtonBasic";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import MobileMenuButton from "@/shared/ui/MobileMenuButton/ui/MobileMenuButton";
import Logo from "../Logo/Logo";
import DesktopNavigation from "../DesktopNavigation/DesktopNavigation";
import MobileNavigation from "../MobileNavigation/MobileNavigation";
import MainMenuActions from "./MainMenuActions";

const MOBILE_NAVIGATION_ID = 'mobile-navigation'

function MainMenu() {

  // const t = useTranslations('Navigation')

  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);

  const handleToggle = (): void => {
    setIsMobileOpen((prev) => !prev)
  }

  const handleClose = (): void => {
    setIsMobileOpen(false)
  }

  return (
    <div className={styles.mainMenu}>
      <Logo className={styles.mainMenu__logo} />

      <DesktopNavigation
        items={navigationItems}
      />

      <MobileNavigation
        items={navigationItems}
        id={MOBILE_NAVIGATION_ID}
        isOpen={isMobileOpen}
        onClose={handleClose}
        className={styles.mainMenu__nav}
      />

      <div className={styles.mainMenu__wrap}>
        <ButtonBasic
          variant='primary'
          rightIcon={<ArrowRight size={18} />}
          size='small'
          className={styles.mainMenu__btnPrimary}
        >
          Lets talk
        </ButtonBasic>

        <MainMenuActions className={styles.mainMenu__actions} />
      </div>

      <MobileMenuButton
        isOpen={isMobileOpen}
        menuId={MOBILE_NAVIGATION_ID}
        onToggle={handleToggle}
        className={styles.mainMenu__button}
      />
    </div>
  );
}

export default MainMenu;