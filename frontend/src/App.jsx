import { useRef, useState } from "react";
import logo from "./assets/logo.svg";
import pencil from "./assets/pencil-svgrepo-com.svg";
import prediction from "./assets/indicator-svgrepo-com.svg";
import UploadIcon from "./components/icons";
import DrawCanvas, { canvasToBlob, clearCanvas } from "./components/DrawCanvas";

const fileType = ["image/png", "image/jpeg", "image/webp"];
const Max_Size = 5;

function App() {
  const [mode, setMode] = useState("upload");
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");
  const [hasInk, setHasInk] = useState(false);

  const canvasRef = useRef(null);

  const handleMode = (next) => {
    if (mode === "next") return;
    setMode(next);
  };

  const chooseFile = (picked) => {
    console.log(picked[0]);
    console.log(picked);
    if (!picked || !picked[0]) return;
    if (!fileType.includes(picked[0].type))
      return setError("Please Choose between PNG, JPG or Webp image");
    if (picked[0].size > Max_Size * 1024 * 1024)
      return setError(`Image size is too large (max->${Max_Size} MB).`);
    setFile(picked[0]);
    setPreviewUrl(URL.createObjectURL(picked[0]));
  };

  const handleClear = () => {
    if (mode !== "draw") {
      setFile(null);
      return;
    } else {
      setHasInk(false);
      clearCanvas(canvasRef.current);
    }
    // resetResult()
  };

  return (
    <div>
      <header>
        <section className="header-left">
          <img src={logo} alt="logo-img" className="logo" />
          <div className="header-left-desc">
            <p>Digit Classifier</p>
            <p>HandWritten Digit Classifier</p>
          </div>
        </section>
        <p className="header-right">About</p>
      </header>

      <section className="hero-text">
        <h1>HandWritten Digit Classification</h1>
        <h2>CNN Based Digit Classification (Upload or Draw Any Digit)</h2>
      </section>

      <main>
        <section className="left-section">
          <div className="top">
            <img src={pencil} alt="pencil-img" className="top-img" />
            <div className="top-content">
              <p>1.Input</p>
              <p>Upload an image or draw a Digit</p>
            </div>
          </div>

          <div className="btn-tab" data-active={mode}>
            <span className="tabs-indicator" aria-hidden="true" />
            <button
              className="btn upload-btn"
              onClick={() => handleMode("upload")}
              aria-pressed={mode === "upload"}
            >
              🔍Upload
            </button>
            <button
              className="btn draw-btn"
              onClick={() => handleMode("draw")}
              aria-pressed={mode === "draw"}
            >
              ✏️Draw
            </button>
          </div>

          <div className="middle" hidden={mode != "upload"}>
            <label className="upload-container">
              {/* <img src={upload} alt="upload-img" className="upload-img" /> */}
              <input
                id="file-input"
                className="file-input"
                type="file"
                accept={fileType.join(",")}
                onChange={(e) => {
                  chooseFile(e.target.files);
                  e.target.value = "";
                }}
              />
              {previewUrl ? (
                <img src={previewUrl} alt="preview" />
              ) : (
                <span className="upload-text">
                  <UploadIcon />
                  {error ? (
                    <strong>{error}</strong>
                  ) : (
                    <>
                      <strong>Click to upload an image</strong>
                      <small>Drag and Drop any image to Upload</small>
                    </>
                  )}
                </span>
              )}
            </label>
          </div>

          <div className="middle" hidden={mode !== "draw"}>
            <div className="canvas-wrap">
              <DrawCanvas
                canvasRef={canvasRef}
                onInk={() => {
                  setHasInk(true);
                  setError(null);
                  // setSampleLabel(null);
                }}
              />
              <span
                className={`canvas-hint${hasInk ? " is-hidden" : ""}`}
                aria-hidden="true"
              >
                Draw a digit here
              </span>
            </div>
          </div>

          <div className="btn-tab">
            <button className="btn clear-btn" onClick={handleClear}>
              ✂️Clear
            </button>
            <button className="btn random-btn">🔄️Random Sample</button>
          </div>
          {/* <div className="bottom">
            <p className="tips">!Tips</p>
            <p>Upload Clear Images For Better Results</p>
            <button class="btn classify-btn">🤖 Classify Digit</button>
          </div> */}
          {/* <button class="btn classify-btn">🤖 Classify Digit</button> */}
        </section>

        <section className="right-section">
          <div className=" top right-top">
            <img src={prediction} alt="pencil-img" className="top-img" />
            <div className="top-content">
              <p>2.Prediction</p>
              <p>Model's Prediction and Scores</p>
            </div>
          </div>
          <div className="middle right-middle">
            <p className="prediction-score">0</p>
            <p className="prediction-text">Predicted Digit</p>
            <div className="progression-text">50% Confidence</div>
            <div className="progress">
              <div className="progress-bar"></div>
            </div>
          </div>

          <div className="bottom right-bottom">
            <p className="prob">📊 Prediction Probabilities</p>
            <div className="container zero">
              <p className="digit">0</p>
              <div className="progress">
                <div className="progress-bar"></div>
              </div>
              <p className="percentage">50.00%</p>
            </div>
            <div className="container one">
              <p className="digit">1</p>
              <div className="progress">
                <div className="progress-bar"></div>
              </div>
              <p className="percentage">00.00%</p>
            </div>
            <div className="container two">
              <p className="digit">2</p>
              <div className="progress">
                <div className="progress-bar"></div>
              </div>
              <p className="percentage">00.00%</p>
            </div>
            <div className="container three">
              <p className="digit">3</p>
              <div className="progress">
                <div className="progress-bar"></div>
              </div>
              <p className="percentage">00.00%</p>
            </div>
            <div className="container four">
              <p className="digit">4</p>
              <div className="progress">
                <div className="progress-bar"></div>
              </div>
              <p className="percentage">00.00%</p>
            </div>
            <div className="container five">
              <p className="digit">5</p>
              <div className="progress">
                <div className="progress-bar"></div>
              </div>
              <p className="percentage">00.00%</p>
            </div>
            <div className="container six">
              <p className="digit">6</p>
              <div className="progress">
                <div className="progress-bar"></div>
              </div>
              <p className="percentage">00.00%</p>
            </div>
            <div className="container seven">
              <p className="digit">7</p>
              <div className="progress">
                <div className="progress-bar"></div>
              </div>
              <p className="percentage">00.00%</p>
            </div>
            <div className="container eight">
              <p className="digit">8</p>
              <div className="progress">
                <div className="progress-bar"></div>
              </div>
              <p className="percentage">00.00%</p>
            </div>
            <div className="container nine">
              <p className="digit">9</p>
              <div className="progress">
                <div className="progress-bar"></div>
              </div>
              <p className="percentage">00.00%</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <button class="btn classify-btn">🤖 Classify Digit</button>
        <p class="footer-text">Model trained on MNIST Dataset</p>
      </footer>
    </div>
  );
}

export default App;
