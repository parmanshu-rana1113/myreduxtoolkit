import React from 'react';
import { useMySelector, useMyDispatch } from '../../MyReduxToolkit/myHooks';
import { increment, decrement, incrementByAmount } from '../counterSlice';

export default function Counter() {

  // ✅ get current counter value from store
  const count = useMySelector(state => state.counter.value);
  const dispatch = useMyDispatch();

  return (
    <div 
      style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // background: 'linear-gradient(135deg, #667eea, #764ba2)',
        fontFamily: 'Poppins, sans-serif',
      }}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '2rem 3rem',
          borderRadius: '16px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          textAlign: 'center',
          width: '320px',
        }}
      >
        <h1
          style={{
            fontSize: '2rem',
            fontWeight: '700',
            color: '#4A4A4A',
            marginBottom: '1rem',
          }}
        >
          Counter App
        </h1>

        <p
          style={{
            fontSize: '1.5rem',
            color: '#333',
            marginBottom: '2rem',
          }}
        >
          Count: <span style={{ color: '#6B46C1', fontWeight: 'bold' }}>{count}</span>
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button
            onClick={() => dispatch(decrement())}
            style={{
              backgroundColor: '#E53E3E',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 16px',
              fontSize: '1rem',
              cursor: 'pointer',
              transition: '0.3s',
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#C53030'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#E53E3E'}
          >
            ➖ Decrement
          </button>

          <button
            onClick={() => dispatch(increment())}
            style={{
              backgroundColor: '#38A169',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 16px',
              fontSize: '1rem',
              cursor: 'pointer',
              transition: '0.3s',
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#2F855A'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#38A169'}
          >
            ➕ Increment
          </button>
        </div>

        <button
          onClick={() => dispatch(incrementByAmount(3))}
          style={{
            marginTop: '1.5rem',
            width: '100%',
            backgroundColor: '#3182CE',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            padding: '10px',
            fontSize: '1rem',
            cursor: 'pointer',
            transition: '0.3s',
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#2B6CB0'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#3182CE'}
        >
          +3 (Payload)
        </button>
      </div>
    </div>
  );
}
