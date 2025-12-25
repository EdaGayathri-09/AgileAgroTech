import os

train_dir = "dataset/train"

classes = sorted(os.listdir(train_dir))
print("Number of classes:", len(classes))
print("Class Names:")
for c in classes:
    print(c)
