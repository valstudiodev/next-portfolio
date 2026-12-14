'use client'
import type { CSSProperties } from 'react';
import { createElement, useEffect } from 'react';
import './textAnim.scss'


interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({
  text,
  className
}: AnimatedTextProps) {
  const title = 'title'

  const classes = [
    title,
    className
  ]
    .filter(Boolean)
    .join(' ')

  const textArray = Array.from(text)

  return (
    <span className={classes}>
      {textArray.map((character, index) => {
        const isSpace = character === ' ';

        return (
          <span
            key={index}
            className={`${title}__letter`}
            style={{
              '--index': index,
              '--space': isSpace ? '0.5em' : '0',

            } as React.CSSProperties}
          >
            {isSpace ? '\u00A0' : character}
          </span>
        )
      })}
    </span>
  )

}


// function splitText() {
//   const elements = document.querySelectorAll<HTMLElement>('[data-split-text]')

//   if (!elements) return

//   elements.forEach((element) => {
//     const text = element.textContent ?? ''

//     const characters = Array.from(text)

//     const fragment = document.createDocumentFragment()

//     characters.forEach((character, index) => {
//       const span = document.createElement('span')

//       span.textContent = character
//       span.classList.add('title__letter')
//       span.dataset.index = String(index)

//       fragment.append(span)
//     });

//     element.textContent = ''
//     element.append(fragment)
//   });
// }


function TextAnim() {

  useEffect(() => {

  }, []);

  return (
    <div>

      <h1 className="color-wave" aria-label="Хвилястий текст">
        <span aria-hidden="true">Х</span>
        <span aria-hidden="true">в</span>
        <span aria-hidden="true">и</span>
        <span aria-hidden="true">л</span>
        <span aria-hidden="true">я</span>
        <span aria-hidden="true">с</span>
        <span aria-hidden="true">т</span>
        <span aria-hidden="true">и</span>
        <span aria-hidden="true">й</span>
      </h1>


      <div className='height-box'></div>
      {/* <section className="text-section">
        <p className="reveal-lines">
          <span>Перший рядок поступово з'являється.</span>
          <span>Після нього відкривається другий рядок.</span>
          <span>Потім з'являється третій рядок.</span>
          <span>І нарешті стає видимим четвертий.</span>
        </p>
      </section> */}

      {/* <section className="text-section">
        <p className="masked-lines">
          <span>Перший рядок відкривається поступово.</span>
          <span>Другий рядок з’являється далі.</span>
          <span>Третій рядок завершує текст.</span>
        </p>
      </section> */}

      {/* <div className="text">
        <span className="line">Перший рядок</span>
        <span className="line">Другий рядок</span>
        <span className="line">Третій рядок</span>
        <span className="line">Четвертий рядок</span>
      </div> */}

      {/* <div className="typewriter-container">
        <h1 className="typewriter-text">Ми створюємо майбутнє у web.</h1>
      </div> */}

      {/* <section className="content">
        <h2 className="scroll-title">Заголовок з'являється під час скролу</h2>
        <p className="scroll-description">
          Цей текст реагує на власне положення у видимій області.
        </p>
      </section> */}

      {/* <h2 className="scroll-left">Поява зліва</h2>
      <h2 className="scroll-right">Поява справа</h2> */}

      {/* <h2 className="scroll-color">
        Колір змінюється під час прокручування
      </h2> */}


      {/* <section className="hero">
        <h1 className="parallax-title">Паралакс-заголовок</h1>
      </section> */}

      {/* <h1 className="combined-title">
        <span>Створюйте</span>
        <span>інтерфейси</span>
        <span>на CSS</span>
        <span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, amet!</span>
      </h1> */}

      {/* <p className="highlight-text">
        CSS може поступово виділяти важливі слова.
      </p> */}

      {/* <h2 className="scroll-mask">
        <span>Текст відкривається під час прокручування</span>
        <span>Lorem ipsum dolor sit amet consectetur</span>
        <span>adipisicing elit. Praesentium nostrum enim</span>
        <span>numquam dicta rem eaque fuga corrupti labore consectetur laboriosam?</span>
      </h2> */}

      {/* <div className="lines" aria-label="Кілька рядків тексту">
        <span aria-hidden="true">Перший рядок тексту</span>
        <span aria-hidden="true">Другий рядок тексту</span>
        <span aria-hidden="true">Третій рядок тексту</span>
      </div> */}

      {/* <h1 className="blur-title">
        Поступова поява з розмиття
      </h1> */}
    </div>
  );
}

export default TextAnim;