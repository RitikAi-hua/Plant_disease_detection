from transformers import CLIPModel, CLIPProcessor

NAME = "openai/clip-vit-base-patch32"
CLIPModel.from_pretrained(NAME).save_pretrained("models/clip")
CLIPProcessor.from_pretrained(NAME).save_pretrained("models/clip")
print("Saved to models/clip")