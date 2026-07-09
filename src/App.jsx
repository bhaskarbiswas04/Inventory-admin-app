import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AddNewItemPage from "./pages/AddNewItemPage";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="page-center-wrapper">
        <div className="finance-content">
          {/* Navigation Links updating the URL path */}
          <div className="nav-buttons">
            <Link to="/">
              <button>Add New Items</button>
            </Link>
            <Link to="/inventory">
              <button>Inventory</button>
            </Link>
            <Link to="/removed-items">
              <button>Removed Items</button>
            </Link>
            <Link to="/remaining-items">
              <button>Remaining Items</button>
            </Link>
          </div>

          <hr />

          {/* Declarative Route mapping handles path rendering */}
          <Routes>
            <Route path="/" element={<AddNewItemPage />} />
            {/* <Route path="/income" element={<IncomePage />} />
            <Route path="/expense" element={<ExpensePage />} />
            <Route path="/savings" element={<SavingsPage />} /> */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
