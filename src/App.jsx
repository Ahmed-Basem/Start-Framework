import "./App.css";
import Home from "./Compnents/Home/Home";
import About from "./Compnents/About/About";
import Contact from "./Compnents/Contact/Contact";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Compnents/Layout/Layout";
import NotFound from "./Compnents/NotFound/NotFound";
import Portfolio from "./Compnents/Portfolio/Portfolio";


let routers = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "portfolio", element: <Portfolio /> },
      { path: "contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={routers}></RouterProvider>
    </>
  );
}

export default App;
