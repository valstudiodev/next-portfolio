import AdvantagesItemsAnim from "./AdvantagesItemsAnim/AdvantagesItemsAnim";
import BasedScroll from "./BasedScroll/BasedScroll";
import HorizontalScroll from "./HorisontalScroll/HorizontalScroll";
import StickyTextSection from "./StickyTextSection/StickyTextSection";
import TestStackingCards from "./TestStackingCards/TestStackingCards";
import './testPage.scss'

function TestPage() {
  const testPage = 'test-page'
  return (
    <div className={testPage}>
      <h1 className={`${testPage}__title`}>Test Page</h1>

      {/* <TextAnim /> */}

      <div className="box"></div>

      {/* <AnimatedText text="Creative developer" /> */}

      {/* <HorizontalScroll /> */}

      {/* <TestStackingCards /> */}

      {/* <StickyTextSection /> */}

      {/* <AdvantagesItemsAnim /> */}

      {/* <BasedScroll /> */}

    </div>
  );
}

export default TestPage;