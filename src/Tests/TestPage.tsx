import HorizontalScroll from "./HorisontalScroll/HorizontalScroll";
import TestStackingCards from "./TestStackingCards/TestStackingCards";
import './testPage.scss'

function TestPage() {
  const testPage = 'test-page'
  return (
    <div className={testPage}>
      <h1 className={`${testPage}__title`}>Test Page</h1>

      <div></div>
      <HorizontalScroll />

      {/* <TestStackingCards /> */}


    </div>
  );
}

export default TestPage;