import Counter from './components/Counter';

function App() {
  return (
    <div className="App" style={{ fontFamily: 'sans-serif', padding: '20px', color: '#fff', backgroundColor: '#242424', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', paddingTop: '40px' }}>My Week 1 React Assignment</h1>
      {/* Renders your interactive component cleanly right here */}
      <Counter />
    </div>
  );
}

export default App;