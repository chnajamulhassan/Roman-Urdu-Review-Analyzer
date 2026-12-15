
import numpy as np
import pickle
import tensorflow as tf
import onnxruntime as ort

from tensorflow.keras.preprocessing.sequence import pad_sequences

# Load original TensorFlow model
tf_model = tf.keras.models.load_model(
    "backend/saved_models/lstm.keras"
)

# Load ONNX model
session = ort.InferenceSession(
    "backend/saved_models/lstm.onnx"
)

# Load tokenizer
with open("backend/saved_models/tokenizer.pkl", "rb") as f:
    tokenizer = pickle.load(f)

# Test sentences
texts = [
    "ye product bohat acha hai",
    "ye product bohat kharab hai",
    "product theek hai"
]

sequences = tokenizer.texts_to_sequences(texts)

padded = pad_sequences(
    sequences,
    maxlen=100,
    padding="post",
    truncating="post"
).astype(np.int32)

# TensorFlow predictions
tf_predictions = tf_model.predict(padded, verbose=0)

# ONNX predictions
input_name = session.get_inputs()[0].name
output_name = session.get_outputs()[0].name

onnx_predictions = session.run(
    [output_name],
    {input_name: padded}
)[0]

# Compare predictions
for i, text in enumerate(texts):
    print("\nText:", text)
    print("TensorFlow:", tf_predictions[i])
    print("ONNX:", onnx_predictions[i])
    print(
        "Maximum difference:",
        np.max(np.abs(tf_predictions[i] - onnx_predictions[i]))
    )
