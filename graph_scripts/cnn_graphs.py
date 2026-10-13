import matplotlib.pyplot as plt
import os

# create graphs folder if not exists
os.makedirs("../graphs", exist_ok=True)

def plot_accuracy(history):
    plt.plot(history.history['accuracy'])
    
    if 'val_accuracy' in history.history:
        plt.plot(history.history['val_accuracy'])
        plt.legend(['Train', 'Validation'])
    else:
        plt.legend(['Train'])

    plt.title('Accuracy vs Epoch')
    plt.xlabel('Epoch')
    plt.ylabel('Accuracy')

    plt.savefig("../graphs/accuracy.png")
    plt.close()


def plot_loss(history):
    plt.plot(history.history['loss'])
    
    if 'val_loss' in history.history:
        plt.plot(history.history['val_loss'])
        plt.legend(['Train', 'Validation'])
    else:
        plt.legend(['Train'])

    plt.title('Loss vs Epoch')
    plt.xlabel('Epoch')
    plt.ylabel('Loss')

    plt.savefig("../graphs/loss.png")
    plt.close()