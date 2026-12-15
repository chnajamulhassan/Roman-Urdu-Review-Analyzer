# Roman Urdu & English Review Analyzer

A Deep Learning-based sentiment analysis web application that classifies user reviews and comments into three sentiment categories: **Positive, Negative, and Neutral**.

The project compares two Recurrent Neural Network architectures — Simple RNN and LSTM — and provides an interactive web interface for sentiment prediction.

## Live Demo

- **Website:** [https://frontend-lemon-theta-59.vercel.app](https://frontend-lemon-theta-59.vercel.app)
- **Backend API:** [https://roman-urdu-review-analyzer.vercel.app](https://roman-urdu-review-analyzer.vercel.app)
- **API Documentation:** [https://roman-urdu-review-analyzer.vercel.app/docs](https://roman-urdu-review-analyzer.vercel.app/docs)
- **GitHub Repository:** [https://github.com/chnajamulhassan/Roman-Urdu-Review-Analyzer](https://github.com/chnajamulhassan/Roman-Urdu-Review-Analyzer)

## Project Overview

The Roman Urdu & English Review Analyzer is developed to understand the sentiment expressed in text reviews and comments.

Users can enter a review through the web interface, and the trained LSTM model predicts whether the text expresses a positive, negative, or neutral sentiment.

The project also compares Simple RNN and LSTM models to evaluate their performance on the same dataset.

## Features

- Three-class sentiment classification.
- Positive, Negative, and Neutral predictions.
- Simple RNN and LSTM model comparison.
- Prediction confidence display.
- Interactive React-based frontend.
- FastAPI-based backend.
- ONNX Runtime for lightweight model inference.
- REST API integration.
- Responsive user interface.

## Technologies Used

### Deep Learning & Machine Learning

- Python
- TensorFlow / Keras
- Simple RNN
- LSTM
- NumPy
- Pandas
- Scikit-learn
- Matplotlib
- Seaborn

### Backend

- FastAPI
- ONNX Runtime
- Uvicorn

### Frontend

- React.js
- Vite
- JavaScript
- Axios
- Recharts

### Deployment & Tools

- Google Colab
- Git & GitHub
- Vercel
- ONNX

## Dataset

**Dataset:** Pak Roman Urdu Sentiment Dataset

**Source:** [https://huggingface.co/datasets/junaid008/pak_roman_urdu_sentiment](https://huggingface.co/datasets/junaid008/pak_roman_urdu_sentiment)

Dataset statistics after cleaning:

| Sentiment | Number of Samples |
| --------- | ----------------: |
| Negative  |            10,513 |
| Neutral   |             8,495 |
| Positive  |            11,502 |
| **Total** |        **30,510** |

### Dataset Split

| Dataset    | Samples |
| ---------- | ------: |
| Training   |  24,408 |
| Validation |   3,051 |
| Testing    |   3,051 |

## Data Preprocessing

The following preprocessing and preparation steps were performed:

1. Dataset loading and inspection.
2. Text cleaning.
3. Label encoding.
4. Tokenization using Keras Tokenizer.
5. Vocabulary size limited to 20,000 words.
6. Sequence padding and truncation.
7. Maximum sequence length of 100.
8. Stratified train, validation, and test split.

## Model Architectures

Two deep learning models were developed and evaluated.

### 1. Simple RNN

Architecture:

- Embedding Layer (64 dimensions)
- SimpleRNN (64 units)
- Dropout (0.3)
- Dense Layer (3 neurons, Softmax activation)

### 2. LSTM

Architecture:

- Embedding Layer (64 dimensions)
- LSTM (64 units)
- Dropout (0.3)
- Dense Layer (3 neurons, Softmax activation)

Both models were trained and evaluated using the same dataset split.

## Model Performance

| Evaluation Metric | Simple RNN |       LSTM |
| ----------------- | ---------: | ---------: |
| Test Accuracy     |     66.04% |     68.31% |
| Macro Precision   |       0.66 |       0.68 |
| Macro Recall      |       0.66 |       0.68 |
| Macro F1-score    |       0.66 |       0.68 |
| Training Time     |  67.67 sec | 125.49 sec |

**Result:** LSTM achieved a test accuracy of 68.31%, outperforming Simple RNN at 66.04% by 2.27 percentage points.

## System Architecture

The application follows a frontend-backend architecture:

1. User enters a review in the React frontend.
2. Axios sends the text to the FastAPI backend.
3. Backend tokenizes and pads the input.
4. ONNX Runtime loads and executes the trained LSTM model.
5. The model generates sentiment probabilities.
6. The predicted sentiment and confidence are returned to the frontend.
7. The result is displayed to the user.

## Project Structure

```text
Roman-Urdu-Review-Analyzer/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── vercel.json
│   └── saved_models/
│       ├── lstm.onnx
│       └── tokenizer.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── docs/
│   ├── Project_Report.docx
│   └── Project_Presentation.pptx
│
├── training_artifacts/
│
├── convert_model.py
├── export_tokenizer.py
├── test_onnx.py
└── README.md
```

The Google Colab training notebook is also available in the repository under `docs/Model_Training.ipynb`.

## Installation & Setup

### Prerequisites

- Python 3.10 or compatible version.
- Node.js and npm.
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/chnajamulhassan/Roman-Urdu-Review-Analyzer.git

cd Roman-Urdu-Review-Analyzer
```

### 2. Backend Setup

```bash
cd backend

python -m venv venv
```

Activate virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the backend:

```bash
uvicorn main:app --reload
```

Backend runs at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Sample Prediction

**Input:**

```text
ye product bohat acha hai
```

**Example Output:**

- Predicted Sentiment: Positive
- Prediction Confidence: 93.47%

Note: Prediction confidence represents the model's confidence for an individual prediction. It is not the same as overall test accuracy.

## Deployment

The project is deployed using Vercel.

- Frontend: React + Vite.
- Backend: FastAPI.
- Model inference: ONNX Runtime.

ONNX Runtime was used to reduce backend deployment size and avoid the serverless deployment size limitations encountered with TensorFlow.

## Project Resources

- [Live Website](https://frontend-lemon-theta-59.vercel.app)
- [GitHub Source Code](https://github.com/chnajamulhassan/Roman-Urdu-Review-Analyzer)
- [Dataset](https://huggingface.co/datasets/junaid008/pak_roman_urdu_sentiment)
- [Backend API](https://roman-urdu-review-analyzer.vercel.app)
- [API Documentation](https://roman-urdu-review-analyzer.vercel.app/docs)

## Limitations

- The model may misclassify ambiguous or context-dependent sentences.
- Roman Urdu spelling variations can affect predictions.
- Performance depends on the quality and coverage of the training dataset.
- The model's test accuracy indicates there is room for improvement.

## Future Improvements

- Expand and improve the training dataset.
- Improve Roman Urdu text normalization.
- Experiment with BiLSTM and Transformer-based models.
- Improve prediction accuracy.
- Add more detailed analytics and visualizations.
- Support a wider range of multilingual text.

## Academic Information

**Project Title:** Roman Urdu & English Review Analyzer

**Student:** Najamul Hassan

**Roll Number:** 665

**Program:** BS Computer Science (BSCS)

**University:** Superior University Lahore

**Course:** Deep Learning

---

## Acknowledgement

This project was developed as part of an academic Deep Learning assignment. It demonstrates the practical application of recurrent neural networks, natural language processing, model evaluation, API development, and web application deployment.

**Thank you for visiting this repository!**
