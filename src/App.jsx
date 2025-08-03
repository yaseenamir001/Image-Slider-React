import ImageSlider from "./components/ImageSlider";
import "./App.css";

function App() {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 app-bg">
      <div className=" rounded-4 overflow-hidden mx-4 slider-container ">
        <ImageSlider />
      </div>
    </div>
  );
}

export default App;
