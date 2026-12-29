import Image from "next/image";
import { ProjectCardData } from "../model/project-card.type";
import './projectCard.scss';
import useIntersectionObserver from "@/shared/hooks/useIntersectionObserver";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Link, LayersArrowDown } from "lucide-react";

interface ProjectCardProps {
  project: ProjectCardData;
  className?: string;
}

function ProjectCard({
  project,
  className = ''
}: ProjectCardProps) {

  const projectCard = 'project-card'

  const t = useTranslations('Projects')

  const {
    ref: cardRef,
    isIntersecting
  } = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.2,
    root: null,
    rootMargin: '0px 0px 0px 0px',
  })

  const imageRef = useRef<HTMLImageElement | null>(null);
  const classes = [
    projectCard,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article
      className={classes}
      data-project-article
      ref={cardRef}
    >
      <div
        data-project-inner
        className={`${projectCard}__inner`}>
        <div className={`${projectCard}__top`}>
          <div className={`${projectCard}__panel`}>
            <div className={`${projectCard}__decors`}>
              <span className={`${projectCard}__decor ${projectCard}__decor--red`}></span>
              <span className={`${projectCard}__decor ${projectCard}__decor--yellow`}></span>
              <span className={`${projectCard}__decor ${projectCard}__decor--green`}></span>
            </div>
            <a
              rel="noreferrer"
              target="_blank"
              href={project.links.code}
              className={`${projectCard}__panel-link`}
            >
              {project.links.code}
            </a>
          </div>
          <div
            data-project-image-wrapper
            className={`${projectCard}__img-wrapper`}>
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              // width={1430}
              // height={800}
              className={`${projectCard}__image`}
              sizes="(max-width: 768px) 100vw, 50vw"
              ref={imageRef}
            />
          </div>
        </div>
        <div className={`${projectCard}__body`}>
          <div className={`${projectCard}__content`}>
            <h3 className={`${projectCard}__title`}>
              {project.title}
            </h3>
            <div className={`${projectCard}__description`}>
              <p>
                {t(project.description)}
              </p>
            </div>
          </div>
          <div className={`${projectCard}__footer`}>
            <ul
              aria-label="Technologies used"
              className={`${projectCard}__stacks`}>
              {project.stacks.map(({ name, icon }) => (
                <li
                  className={`${projectCard}__stack`}
                  key={name}
                >
                  {icon && (
                    <Image
                      src={icon}
                      alt=""
                      width={25}
                      height={25}
                      aria-hidden="true"
                    />
                  )}
                  {/* <span>{name}</span> */}
                </li>
              ))}
            </ul>
            <div className={`${projectCard}__actions`}>
              <a
                target="_blank"
                href={project.links.demo}
                rel="noreferrer"
                className={`${projectCard}__link ${projectCard}__link--demo`}
              >
                <LayersArrowDown size={20} />
              </a>

              <a
                target="_blank"
                href={project.links.code}
                rel="noreferrer"
                className={`${projectCard}__link ${projectCard}__link--code`}
              >
                <Link size={20} />
              </a>
            </div>
          </div>
        </div>
        <div
          data-project-shade
          className={`${projectCard}__shade`}
          aria-hidden="true"
        ></div>
      </div>
    </article>
  );
}

export default ProjectCard;