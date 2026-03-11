import './App.css';

import { Button } from './components/Button.jsx';
import { ButtonList } from './components/ButtonList.jsx';
import Greeting from './components/Greeting.jsx';

function App() {
  return (
    <>
      <Greeting />
      <Button />
      <h2>List of buttons:</h2>
      <ButtonList />
    </>
  );
}

export default App;
