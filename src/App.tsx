
import { BrowserRouter as Router,Route,Routes } from 'react-router-dom';
import Login from './Registration/Login'; 
import Register from './Registration/Register';

function App() {
  return (
    <Router>
      <Routes>
      <Route path="/Registration/Login" element={<Login/>} />
     <Route path="/Registration/Register" element={<Register/>} />
    </Routes>
    </Router>
  );
}

export default App;