import tensorflow as tf

# Load model WITHOUT compiling
model = tf.keras.models.load_model("../models/plant_disease_model.h5", compile=False)
print("✅ Model Loaded Successfully!")

# Recompile the model for evaluation
model.compile(
    optimizer='adam',
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)

# Load validation dataset with rescaling
val_ds = tf.keras.preprocessing.image_dataset_from_directory(
    "../dataset/plant-disease/val",
    image_size=(224, 224),
    batch_size=32,
    shuffle=False
)

# Normalize images to [0,1]
val_ds = val_ds.map(lambda x, y: (x/255.0, y))

# Evaluate
loss, accuracy = model.evaluate(val_ds)
print(f"\n📊 Validation Loss: {loss:.4f}")
print(f"📈 Validation Accuracy: {accuracy:.4f}")
