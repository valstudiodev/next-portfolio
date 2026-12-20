import './styles.scss'

function HorizontalScroll() {
  return (
    // <div className='wrapper'>
    //   <div className='box'></div>
    //   <div className='box2'></div>
    // </div>

    // <section className="cards">
    //   <article className="card">Перша картка</article>
    //   <article className="card">Друга картка</article>
    //   <article className="card">Третя картка</article>
    // </section>

    // <section className="features">
    //   <article className="feature">
    //     <h2>Швидкість</h2>
    //     <p>Опис першої можливості.</p>
    //   </article>

    //   <article className="feature">
    //     <h2>Гнучкість</h2>
    //     <p>Опис другої можливості.</p>
    //   </article>

    //   <article className="feature">
    //     <h2>Контроль</h2>
    //     <p>Опис третьої можливості.</p>
    //   </article>
    // </section>

    <div className="carousel">
      <div className="carousel__sticky">
        <div className="carousel__track">
          <article className="slide slide--01">1</article>
          <article className="slide slide--02">2</article>
          <article className="slide slide--03">3</article>
          <article className="slide slide--04">4</article>
          <article className="slide slide--05">5</article>
        </div>

        <div className='carousel__progress'>
          <div className="carousel__progress-bar"></div>
        </div>
      </div>
    </div>

  );
}

export default HorizontalScroll;