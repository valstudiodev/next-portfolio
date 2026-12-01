import { getTranslations } from 'next-intl/server';

import styles from './HomePage.module.scss';
import { SectionHeading } from '@/shared/ui/SectionHeading';

export async function HomePage() {
  const t = await getTranslations('HomePage');

  return (
    <div className={styles.homePage}>
      <SectionHeading
        label={t('description')}
        title={t('title')}
        titleLabel='developer'
        titleType='h2'
        index={0}
      />
    </div>
  );
}

