
import tensorflow as tf
import tf2onnx

MODEL_PATH = "backend/saved_models/lstm.keras"
ONNX_PATH = "backend/saved_models/lstm.onnx"

print("Loading LSTM model...")

model = tf.keras.models.load_model(MODEL_PATH)

@tf.function(
    input_signature=[
        tf.TensorSpec(shape=[None, 100], dtype=tf.int32, name="input")
    ]
)
def serve(x):
    return model(x, training=False)

print("Converting model to ONNX...")

tf2onnx.convert.from_function(
    serve,
    input_signature=[
        tf.TensorSpec(shape=[None, 100], dtype=tf.int32, name="input")
    ],
    opset=13,
    output_path=ONNX_PATH
)

print("ONNX conversion completed!")
print("Saved at:", ONNX_PATH)
