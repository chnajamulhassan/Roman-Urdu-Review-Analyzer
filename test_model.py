
import re
import pickle
import numpy as np

from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.sequence import pad_sequences

model = load_model("saved_models/lstm.keras")

with open("saved_models/tokenizer.pkl", "rb") as f:
    tokenizer = pickle.load(f)

with open("saved_models/label_encoder.pkl", "rb") as f:
    label_encoder = pickle.load(f)


def predict_sentiment(text):
    text = text.lower()
    text = re.sub(r'http\S+|www\S+', '', text)
    text = re.sub(r'\s+', ' ', text).strip()

    sequence = tokenizer.texts_to_sequences([text])

    padded = pad_sequences(
        sequence,
        maxlen=100,
        padding="post",
        truncating="post"
    )

    probabilities = model.predict(padded, verbose=0)[0]

    index = np.argmax(probabilities)
    sentiment = label_encoder.inverse_transform([index])[0]

    confidence = probabilities[index] * 100

    print("Comment:", text)
    print("Sentiment:", sentiment)
    print("Confidence:", round(float(confidence), 2), "%")


predict_sentiment("ye product bohat acha hai")
predict_sentiment("this product is very bad")
