import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import UserPages from './pages/UserPages';
import PostPages from './pages/PostPages';

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">React CRUD</Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/users">User</Link>
             <Link className="nav-link" to="/posts">Post</Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route
          path="/"
          element={
            <div className="container py-5 text-center">
              <h1>Selamat Datang di Aplikasi React CRUD</h1>
              <p className="lead">Silahkan Pilih Menu</p>
            </div>
          }
        />
        <Route path="/users" element={<UserPages />} />
         <Route path="/posts" element={<PostPages />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
