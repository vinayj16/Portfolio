import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const TestComponent = () => <div>Router Test Component</div>;

const TestRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TestComponent />} />
      </Routes>
    </Router>
  );
};

export default TestRouter;
