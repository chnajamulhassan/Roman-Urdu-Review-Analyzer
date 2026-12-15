
import pickle
import json

with open("backend/saved_models/tokenizer.pkl", "rb") as f:
    tokenizer = pickle.load(f)

tokenizer_data = {
    "word_index": tokenizer.word_index,
    "num_words": tokenizer.num_words,
    "oov_token": tokenizer.oov_token,
    "filters": tokenizer.filters,
    "lower": tokenizer.lower,
    "split": tokenizer.split
}

with open("backend/saved_models/tokenizer.json", "w", encoding="utf-8") as f:
    json.dump(tokenizer_data, f)

print("Tokenizer exported successfully!")
