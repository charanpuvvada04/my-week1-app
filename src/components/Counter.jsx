import { useState } from 'react';
 
export default function Counter() {
  const [count, setCount] = useState(0);
 
  return (
    <div className='counter' style={{ textAlign: 'center', marginTop: '30px' }}>
      <h2>Count: {count}</h2>
      <button style={{ margin: '5px', padding: '10px 20px', cursor: 'pointer' }} onClick={() => setCount(c => c + 1)}>Increment</button>
      <button style={{ margin: '5px', padding: '10px 20px', cursor: 'pointer' }} onClick={() => setCount(c => c - 1)}>Decrement</button>
      <button style={{ margin: '5px', padding: '10px 20px', cursor: 'pointer' }} onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}