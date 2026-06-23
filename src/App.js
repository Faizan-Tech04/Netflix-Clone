import Home from "./pages/Home.js";
import React, { useState, useEffect } from "react";

import Loading from "./components/Loading.js";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  return <div>{loading ? <Loading /> : <Home />}</div>;
}

export default App;
