import { BrowserRouter } from "react-router-dom";
import { AppRouter } from "./config";

const App = () => {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  )
}

export default App;