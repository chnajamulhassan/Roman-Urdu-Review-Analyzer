
import os
import re
import json
import numpy as np

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import onnxruntime as ort

# Project paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "saved_models")

# Load trained model and preprocessing files
session = ort.InferenceSession(
    os.path.join(MODEL_DIR, "lstm.onnx"),
    providers=["CPUExecutionProvider"]
)

input_name = session.get_inputs()[0].name
output_name = session.get_outputs()[0].name

with open(os.path.join(MODEL_DIR, "tokenizer.json"), "r", encoding="utf-8") as file:
    tokenizer_data = json.load(file)

word_index = tokenizer_data["word_index"]
num_words = tokenizer_data["num_words"]
oov_token = tokenizer_data["oov_token"]
filters = tokenizer_data["filters"]
lower = tokenizer_data["lower"]
split = tokenizer_data["split"]

LABELS = ["negative", "neutral", "positive"]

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
def pad_sequence(sequence, maxlen=100):
    padded = np.zeros((1, maxlen), dtype=np.int32)
    sequence = sequence[:maxlen]

    if sequence:
        padded[0, :len(sequence)] = sequence

    return padded


class ReviewRequest(BaseModel):
    text: str


def clean_text(text):
    text = str(text).lower()
    text = re.sub(r'http\S+|www\S+', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text
def texts_to_sequences(text):
    if lower:
        text = text.lower()

    translate_table = str.maketrans({
        char: split for char in filters
    })

    text = text.translate(translate_table)
    words = text.split(split)

    sequence = []

    for word in words:
        if not word:
            continue

        index = word_index.get(word)

        if index is None or (num_words and index >= num_words):
            if oov_token and oov_token in word_index:
                sequence.append(word_index[oov_token])
        else:
            sequence.append(index)

    return sequence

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

    sequence = texts_to_sequences(cleaned_text)

    padded = pad_sequence(sequence, MAX_LEN)

    probabilities = session.run(
        [output_name],
        {input_name: padded.astype(np.int32)}
    )[0][0]

    predicted_index = int(np.argmax(probabilities))

    sentiment = LABELS[predicted_index]

    confidence = float(probabilities[predicted_index]) * 100

    return {
        "input": request.text,
        "sentiment": sentiment,
        "confidence": round(confidence, 2)
    }
