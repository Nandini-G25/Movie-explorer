import { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";

function App() {

  const [searchTerm , setSearchTerm] = useState("");

  return (
    <div className="app">
      <Header />
      
      <div className="search-box">
        <input 
          type="text"
          placeholder="Search movie..."
          className="search-input"
          value={searchTerm}
          onChange={ (e) => setSearchTerm(e.target.value)}
        />
      </div>
      <Home searchTerm={searchTerm} />
    </div>
  );
}

export default App; 