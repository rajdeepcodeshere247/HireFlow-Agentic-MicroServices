import torch
from transformers import BitsAndBytesConfig, AutoModelForCausalLM

def load_quantized_model(model_id: str):
    # Quantize models to 4-bit (NF4) for local model serving inside microservices
    bnb_config = BitsAndBytesConfig(
        load_in_4bit=True,
        bnb_4bit_use_double_quant=True,
        bnb_4bit_quant_type="nf4",
        bnb_4bit_compute_dtype=torch.bfloat16
    )
    
    model = AutoModelForCausalLM.from_pretrained(
        model_id,
        quantization_config=bnb_config,
        device_map="auto"
    )
    
    print(f"Quantized 4-bit model loaded successfully: {model_id}")
    return model
