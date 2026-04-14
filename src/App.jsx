import "./assets/styles.css";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Button from "./components/common/Button";
import Input from "./components/common/Input";
import Dashboard from "./components/layout/Dashboard/Dashboard";
import UserGateway from "./components/UserGateway";

function App() {
  return (
    <>
      <Navbar />
      <h1>Hello </h1>
      <Input />
      <Button />
      <Dashboard />
      <UserGateway />
      <h2>Year: {new Date().getFullYear()}</h2>
      <Footer />
    </>
  );
}

export default App;