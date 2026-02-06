import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

/*🧠 Interview-level sentence (you can say this)

“I keep shared state in the parent component, handle side effects in pages using useEffect, and keep UI components stateless.”

That’s a frontend dev answer.

You should be able to say this 👇 confidently:

“I built a Movie Explorer app using React.
I used functional components, hooks like useState and useEffect,
fetched real-time movie data from the OMDb API,
handled loading, error states, and search optimization
(minimum 3 characters), and designed a responsive UI using CSS Grid.”
*/