import { professionalProfileData } from "../data/professionalProfile.data";
import "./professionalProfile.scss";

interface ProfessionalProfileProps {
  className?: string;
}

function ProfessionalProfile({
  className = ''
}: ProfessionalProfileProps) {
  const professionalProfile = 'professional-profile'

  const classes = [
    professionalProfile,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article className={classes}>
      <div className={`${professionalProfile}__inner`}>
        <div className={`${professionalProfile}__header`}>
          <div className={`${professionalProfile}__decors`}>
            <span className={`${professionalProfile}__decor ${professionalProfile}__decor--red`}></span>
            <span className={`${professionalProfile}__decor ${professionalProfile}__decor--yellow`}></span>
            <span className={`${professionalProfile}__decor ${professionalProfile}__decor--green`}></span>
          </div>
          <span className={`${professionalProfile}__subtitle`}>
            about.ts
          </span>
          <span className={`${professionalProfile}__compiling`}>
            compiling...
          </span>
        </div>
        <div className={`${professionalProfile}__body`}>
          <span className={`${professionalProfile}__declaration`}>
            const <span> valentyn = {'{'}</span>
          </span>

          <ul className={`${professionalProfile}__list`}>
            {professionalProfileData.map(({ id, label, text }, index) => (
              <li
                key={id}
                className={`${professionalProfile}__item`}
                style={{ '--index': index } as React.CSSProperties}
              >
                <span className={`${professionalProfile}__label`}>
                  {label}:
                </span>
                <p className={`${professionalProfile}__text`}>
                  &ldquo;{text}&rdquo;
                </p>
              </li>
            ))}
          </ul>
          <span className={`${professionalProfile}__closing`}>
            {'}'}
          </span>
        </div>
      </div>
    </article>

  );
}

export default ProfessionalProfile;