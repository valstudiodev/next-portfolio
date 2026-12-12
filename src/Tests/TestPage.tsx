import HorizontalScroll from "./HorisontalScroll/HorizontalScroll";
import TestStackingCards from "./TestStackingCards/TestStackingCards";
import TextAnim from "./TextAnim/TextAnim";
import './testPage.scss'

function TestPage() {
  const testPage = 'test-page'
  return (
    <div className={testPage}>
      <h1 className={`${testPage}__title`}>Test Page</h1>

      <div></div>
      {/* <HorizontalScroll /> */}

      {/* <TestStackingCards /> */}

      <TextAnim />
    </div>
  );
}

export default TestPage;