import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import PomodoroClock from './components/PomodoroClock';

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <PomodoroClock />
      </div>
    </Provider>
  );
}

export default App;
