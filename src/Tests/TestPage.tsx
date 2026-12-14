import HorizontalScroll from "./HorisontalScroll/HorizontalScroll";
import StickyTextSection from "./StickyTextSection/StickyTextSection";
import TestStackingCards from "./TestStackingCards/TestStackingCards";
import TextAnim, { AnimatedText } from "./TextAnim/TextAnim";
import './testPage.scss'

function TestPage() {
  const testPage = 'test-page'
  return (
    <div className={testPage}>
      <h1 className={`${testPage}__title`}>Test Page</h1>

      <TextAnim />

      {/* <AnimatedText text="Creative developer" /> */}

      {/* <HorizontalScroll /> */}

      {/* <TestStackingCards /> */}

      <StickyTextSection />


    </div>
  );
}

export default TestPage;