import TestStackingCards from "./TestStackingCards/TestStackingCards";
import './testPage.scss'

function TestPage() {
  const testPage = 'test-page'
  return (
    <div className={testPage}>
      <h1 className={`${testPage}__title`}>Test Page</h1>
      <TestStackingCards />
    </div>
  );
}

export default TestPage;