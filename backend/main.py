
import os
import re
import pickle
import numpy as np

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.sequence import pad_sequences

# Project paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.path.join(BASE_DIR, "saved_models")

# Load trained model and preprocessing files
model = load_model(os.path.join(MODEL_DIR, "lstm.keras"))

with open(os.path.join(MODEL_DIR, "tokenizer.pkl"), "rb") as file:
    tokenizer = pickle.load(file)

with open(os.path.join(MODEL_DIR, "label_encoder.pkl"), "rb") as file:
    label_encoder = pickle.load(file)

app = FastAPI(title="Roman Urdu Review Analyzer")

# CORS for frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

MAX_LEN = 100


class ReviewRequest(BaseModel):
    text: str


def clean_text(text):
    text = str(text).lower()
    text = re.sub(r'http\S+|www\S+', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text


@app.get("/")
def home():
    return {
        "message": "Roman Urdu Review Analyzer API is running"
    }


@app.post("/predict")
def predict_review(request: ReviewRequest):

    cleaned_text = clean_text(request.text)

    if not cleaned_text:
        raise HTTPException(
            status_code=400,
            detail="Please enter a valid comment."
        )

    sequence = tokenizer.texts_to_sequences([cleaned_text])

    padded = pad_sequences(
        sequence,
        maxlen=MAX_LEN,
        padding="post",
        truncating="post"
    )

    probabilities = model.predict(padded, verbose=0)[0]

    predicted_index = int(np.argmax(probabilities))

    sentiment = label_encoder.inverse_transform(
        [predicted_index]
    )[0]

    confidence = float(probabilities[predicted_index]) * 100

    return {
        "input": request.text,
        "sentiment": sentiment,
        "confidence": round(confidence, 2)
    }
