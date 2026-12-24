function App() {
  return (
    <div>
      <header>
        <section className="header-left">
          <img src="./assets/logo.svg" alt="logo-img" className="logo" />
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
            <img
              src="Assets/pencil-svgrepo-com.svg"
              alt="pencil-img"
              className="top-img"
            />
            <div className="top-content">
              <p>1.Input</p>
              <p>Upload an image or draw a Digit</p>
            </div>
          </div>
          <div className="middle">
            <div className="middle-first">
              <button className="btn upload-btn">🔍Upload</button>
              <button className="btn draw-btn">✏️Draw</button>
            </div>
            <div className="upload-container">
              <img
                src="Assets/upload-svgrepo-com.svg"
                alt="upload-img"
                className="upload-img"
              />
            </div>
            <div className="middle-last">
              <button className="btn clear-btn">✂️Clear</button>
              <button className="btn random-btn">🔄️Random Sample</button>
            </div>
          </div>
          <div className="bottom">
            <p className="tips">!Tips</p>
            <p>Upload Clear Images For Better Results</p>
          </div>
        </section>

        <section className="right-section">
          <div className=" top right-top">
            <img
              src="Assets/indicator-svgrepo-com.svg"
              alt="pencil-img"
              className="top-img"
            />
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
    </div>
  );
}

export default App;
