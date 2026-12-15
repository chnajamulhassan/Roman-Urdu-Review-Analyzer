
import { useState } from "react";
import axios from "axios";
import {
  BrainCircuit, Code2, Database, FileText, Presentation,
  Video, Sparkles, Send, RotateCcw, ArrowRight,
  CheckCircle2, Activity, Clock3, Target
} from "lucide-react";
import "./App.css";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

const resources = [
  { title: "Dataset", description: "Pak Roman Urdu Sentiment Dataset", icon: Database, url: "https://huggingface.co/datasets/junaid008/pak_roman_urdu_sentiment", label: "Explore Dataset" },
  { title: "GitHub Repository", description: "Source code and trained models", icon: Code2, url: "https://github.com/chnajamulhassan/Roman-Urdu-Review-Analyzer.git", label: "View Source Code" },
  { title: "Project Report", description: "Complete project documentation", icon: FileText, url: "https://drive.google.com/file/d/1U_RmJl3oOZq7Ki8pGe5l-4v4guu1UF6-/view?usp=sharing", label: "View Project Report" },
  { title: "Presentation", description: "Project slides and results", icon: Presentation, url: "https://docs.google.com/presentation/d/1LxrWGWj8gXc1y3PDe6UZGYdt6Y8tPvXq/edit?usp=sharing&ouid=107662592479196420671&rtpof=true&sd=true", label: "View Presentation PPt" },
  { title: "Video Demo", description: "Project demonstration on YouTube", icon: Video, url: "https://youtu.be/Wvvgcdc4_LU", label: "View Project Demo" },
];

const accuracyData = [
  { model: "Simple RNN", accuracy: 66.04 },
  { model: "LSTM", accuracy: 68.31 },
];

const f1Data = [
  { model: "Simple RNN", score: 0.66 },
  { model: "LSTM", score: 0.68 },
];

const trainingData = [
  { model: "Simple RNN", seconds: 67.67 },
  { model: "LSTM", seconds: 125.49 },
];


function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzeReview = async () => {
    if (!text.trim()) {
      setError("Please enter a comment to analyze.");
      setResult(null);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await axios.post(
      `${import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"}/predict`,
        {
          text: text
        }
      );

      setResult(response.data);


    } catch (err) {
      setError(err.response?.data?.detail || "Unable to connect to the API.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setText("");
    setResult(null);
    setError("");
  };

  const colors = {
    positive: "#16a34a",
    negative: "#dc2626",
    neutral: "#d97706",
  };

  return (
    <div className="app">
      <nav className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon"><BrainCircuit /></span>
          <span>Review<span className="brand-accent">AI</span></span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#analyzer">Live Demo</a>
          <a href="#comparison">Models</a>
          <a href="#resources">Resources</a>
        </div>

        <a className="nav-button" href="#analyzer">
          Try Analyzer <ArrowRight size={16} />
        </a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={15} /> DEEP LEARNING PROJECT
            </div>

            <h1>
              Understand the emotion
              <br />
              behind every <span>review.</span>
            </h1>

            <p>
              An intelligent sentiment analysis system that classifies
              Roman Urdu and English comments into Positive, Negative,
              and Neutral categories using deep learning.
            </p>

            <div className="hero-actions">
              <a href="#analyzer" className="primary-button">
                Analyze a Review <ArrowRight size={17} />
              </a>
              <a href="#comparison" className="secondary-button">
                Explore Research
              </a>
            </div>

            <div className="hero-tags">
              <span><CheckCircle2 size={15} /> LSTM Model</span>
              <span><CheckCircle2 size={15} /> Simple RNN Comparison</span>
              <span><CheckCircle2 size={15} /> 3 Sentiment Classes</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="brain-card">
              <div className="brain-top">
                <span><Activity size={17} /> AI ANALYSIS</span>
                <span className="live-dot">LIVE</span>
              </div>
              <BrainCircuit className="brain-art" strokeWidth={1} />
              <div className="visual-line"></div>
              <div className="visual-result">
                <span>Sentiment detection</span>
                <strong>Positive <span>●</span></strong>
              </div>
              <div className="visual-result">
                <span>Deep learning</span>
                <strong>LSTM Network</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="stats-strip">
          <div><strong>30,510</strong><span>Dataset Comments</span></div>
          <div><strong>3</strong><span>Sentiment Classes</span></div>
          <div><strong>2</strong><span>Models Compared</span></div>
          <div><strong>68.31%</strong><span>Best Test Accuracy</span></div>
        </section>

        <section className="section analyzer-section" id="analyzer">
          <div className="section-heading">
            <span className="section-label">INTERACTIVE DEMO</span>
            <h2>Try the Sentiment Analyzer</h2>
            <p>Enter a Roman Urdu or English comment and let the LSTM model analyze its sentiment.</p>
          </div>

          <div className="analyzer-card">
            <label htmlFor="comment">Your review or comment</label>
            <textarea
              id="comment"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Example: Ye product bohat acha hai..."
              rows={5}
            />

            <div className="analyzer-controls">
              <span>{text.length} characters</span>
              <button onClick={analyzeReview} disabled={loading}>
                {loading ? "Analyzing..." : "Analyze Sentiment"}
                <Send size={17} />
              </button>
            </div>

            {error && <p className="error-message">{error}</p>}

            {result && (
              <div className="result-panel">
                <div className="result-top">
                  <div>
                    <span className="result-caption">PREDICTED SENTIMENT</span>
                    <h3 style={{ color: colors[result.sentiment] }}>
                      {result.sentiment.toUpperCase()}
                    </h3>
                  </div>
                  <div className="confidence-circle">
                    <strong>{result.confidence}%</strong>
                    <span>Confidence</span>
                  </div>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${result.confidence}%`,
                      background: colors[result.sentiment],
                    }}
                  />
                </div>

                <button className="reset-button" onClick={reset}>
                  <RotateCcw size={15} /> Analyze another comment
                </button>
              </div>
            )}
          </div>
          <p className="demo-note">Powered by TensorFlow, Keras, LSTM and FastAPI.</p>
        </section>

        
<section className="section comparison-section" id="comparison">
  <div className="section-heading">
    <span className="section-label">MODEL EVALUATION</span>
    <h2>RNN vs LSTM Performance</h2>
    <p>
      Both models were trained and evaluated using the same dataset,
      preprocessing pipeline and test split.
    </p>
  </div>

  <div className="comparison-grid">
    <div className="model-card">
      <span className="model-name">SIMPLE RNN</span>
      <strong className="model-accuracy">66.04%</strong>
      <span className="model-caption">Test Accuracy</span>
      <div className="metric-row">
        <span>Macro F1-score</span><strong>0.66</strong>
      </div>
      <div className="metric-row">
        <span>Training time</span><strong>67.67 sec</strong>
      </div>
    </div>

    <div className="model-card featured-model">
      <span className="model-name">LSTM</span>
      <strong className="model-accuracy">68.31%</strong>
      <span className="model-caption">Test Accuracy</span>
      <div className="metric-row">
        <span>Macro F1-score</span><strong>0.68</strong>
      </div>
      <div className="metric-row">
        <span>Training time</span><strong>125.49 sec</strong>
      </div>
      <span className="model-badge">Selected for final application</span>
    </div>
  </div>

  <div className="charts-grid">
    <div className="chart-card">
      <h3>Test Accuracy</h3>
      <p>Model classification accuracy (%)</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={accuracyData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#34364e" />
          <XAxis dataKey="model" stroke="#a5abc0" />
          <YAxis domain={[0, 100]} stroke="#a5abc0" />
          <Tooltip />
          <Bar dataKey="accuracy" name="Accuracy (%)" fill="#9b7afa" radius={[7, 7, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>

    <div className="chart-card">
      <h3>Macro F1-Score</h3>
      <p>Overall class-wise F1 performance</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={f1Data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#34364e" />
          <XAxis dataKey="model" stroke="#a5abc0" />
          <YAxis domain={[0, 1]} stroke="#a5abc0" />
          <Tooltip />
          <Bar dataKey="score" name="Macro F1" fill="#38bdf8" radius={[7, 7, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>

    <div className="chart-card">
      <h3>Training Time</h3>
      <p>Time required to train each model (seconds)</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={trainingData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#34364e" />
          <XAxis dataKey="model" stroke="#a5abc0" />
          <YAxis stroke="#a5abc0" />
          <Tooltip />
          <Bar dataKey="seconds" name="Training Time (sec)" fill="#34d399" radius={[7, 7, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>

  <p className="comparison-note">
    LSTM achieved 2.26 percentage points higher test accuracy
    than Simple RNN. The final application uses LSTM.
  </p>
</section>


        <section className="section resources-section" id="resources">
          <div className="section-heading">
            <span className="section-label">PROJECT DOCUMENTATION</span>
            <h2>Explore Project Resources</h2>
            <p>Access the dataset, source code, academic documentation and demonstration.</p>
          </div>

          <div className="resources-grid">
            {resources.map((item) => {
              const Icon = item.icon;
              return (
                <div className="resource-card" key={item.title}>
                  <div className="resource-icon"><Icon size={23} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.url ? (
                    <a href={item.url} target="_blank" rel="noreferrer">
                      {item.label} <ArrowRight size={15} />
                    </a>
                  ) : (
                    <span className="coming-soon">{item.label}</span>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="brand">
          <span className="brand-icon"><BrainCircuit /></span>
          <span>Review<span className="brand-accent">AI</span></span>
        </div>
        <p>Roman Urdu & English Review/Comment Analyzer</p>
        <span>Deep Learning Academic Project · 2026</span>
      </footer>
    </div>
  );
}

export default App;
