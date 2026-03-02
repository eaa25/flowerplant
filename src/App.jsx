import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Layout from "./Layout";
import DefaultPage from "./views/DefaultPage";
import AddPlantPage from "./views/AddPlant";
import EditPlantPage from "./views/EditPlant";
import AboutPage from "./views/AboutPage";
import "./app.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <DefaultPage /> },
      { path: "create", element: <AddPlantPage /> },
      { path: "about", element: <AboutPage /> },
      { path: "update/:id", element: <EditPlantPage /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;