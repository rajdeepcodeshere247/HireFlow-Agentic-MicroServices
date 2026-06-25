use wasm_bindgen::prelude::*;
use std::collections::HashMap;

#[wasm_bindgen]
pub fn score_resume_wasm(resume_tokens: &str, job_description_tokens: &str) -> f64 {
    // High-performance token overlap scoring run in WebAssembly context
    let resume_map = tokenize(resume_tokens);
    let job_map = tokenize(job_description_tokens);
    
    let mut dot_product = 0.0;
    let mut magnitude_a = 0.0;
    let mut magnitude_b = 0.0;
    
    for (token, val) in &job_map {
        if let Some(r_val) = resume_map.get(token) {
            dot_product += val * r_val;
        }
        magnitude_b += val * val;
    }
    
    for val in resume_map.values() {
        magnitude_a += val * val;
    }
    
    if magnitude_a == 0.0 || magnitude_b == 0.0 {
        return 0.0;
    }
    
    dot_product / (magnitude_a.sqrt() * magnitude_b.sqrt())
}

fn tokenize(text: &str) -> HashMap<String, f64> {
    let mut tokens = HashMap::new();
    let words = text.to_lowercase();
    let words = words.split_whitespace();
    
    let mut total = 0.0;
    for word in words {
        let clean_word: String = word.chars().filter(|c| c.is_alphanumeric()).collect();
        if !clean_word.is_empty() {
            *tokens.entry(clean_word).or_insert(0.0) += 1.0;
            total += 1.0;
        }
    }
    
    if total > 0.0 {
        for val in tokens.values_mut() {
            *val /= total;
        }
    }
    tokens
}
