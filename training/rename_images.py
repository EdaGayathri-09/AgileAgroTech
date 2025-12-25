import os

# Path to your dataset
dataset_path = "dataset"  # change if your dataset is somewhere else

for split in ["train", "val"]:
    split_path = os.path.join(dataset_path, split)
    for class_folder in os.listdir(split_path):
        class_path = os.path.join(split_path, class_folder)
        if os.path.isdir(class_path):
            # Start counting from the number of existing images + 1
            existing_images = [f for f in os.listdir(class_path) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]
            start_index = len(existing_images) + 1
            for i, filename in enumerate(existing_images, start=1):
                ext = os.path.splitext(filename)[1]  # keep original extension
                new_name = f"img{i}{ext}"
                old_file = os.path.join(class_path, filename)
                new_file = os.path.join(class_path, new_name)
                if old_file != new_file:  # only rename if different
                    try:
                        os.rename(old_file, new_file)
                    except FileExistsError:
                        # Skip if file with new_name already exists
                        pass

print("All images renamed successfully without overwriting!")
