import math
import json
from typing import Dict, List, Any

class DPOPreferenceDataset:
    """
    Direct Preference Optimization (DPO) Dataset Builder & Loss Calculator
    for aligning candidate interview scoring models with expert recruiter feedback.
    """
    def __init__(self, beta: float = 0.1):
        self.beta = beta
        self.samples: List[Dict[str, str]] = []

    def add_preference_pair(self, prompt: str, chosen: str, rejected: str, metadata: Dict[str, Any] = None):
        self.samples.append({
            "prompt": prompt,
            "chosen": chosen,
            "rejected": rejected,
            "metadata": metadata or {}
        })

    def export_jsonl(self, filepath: str):
        with open(filepath, "w", encoding="utf-8") as f:
            for s in self.samples:
                f.write(json.dumps(s) + "\n")

    @staticmethod
    def sigmoid(x: float) -> float:
        return 1.0 / (1.0 + math.exp(-max(min(x, 20.0), -20.0)))

    def compute_dpo_loss(self, logprob_pi_chosen: float, logprob_ref_chosen: float,
                         logprob_pi_rejected: float, logprob_ref_rejected: float) -> float:
        """
        DPO Loss:
        L_DPO = - log sigma( beta * (log(pi(y_w|x) / ref(y_w|x)) - log(pi(y_l|x) / ref(y_l|x))) )
        """
        chosen_logratio = logprob_pi_chosen - logprob_ref_chosen
        rejected_logratio = logprob_pi_rejected - logprob_ref_rejected
        
        logits = self.beta * (chosen_logratio - rejected_logratio)
        prob = self.sigmoid(logits)
        loss = -math.log(max(prob, 1e-12))
        return round(loss, 6)

if __name__ == "__main__":
    dpo = DPOPreferenceDataset(beta=0.1)

    # Sample Pair 1: Technical Depth & Correct Evaluation
    dpo.add_preference_pair(
        prompt="Candidate explains CAP theorem tradeoffs in distributed databases.",
        chosen="Excellent breakdown of Brewer's theorem: clearly contrasts CP (consistency/partition tolerance like Spanner/CockroachDB) with AP (availability/partition tolerance like Cassandra) and explains PACELC tradeoffs during normal operations.",
        rejected="The candidate said databases can either have fast speed or big storage. Score: 10/10.",
        metadata={"role": "Staff Distributed Systems Engineer"}
    )

    # Sample Pair 2: Code Quality & Edge Cases
    dpo.add_preference_pair(
        prompt="Candidate implements an LRU Cache with O(1) get and put.",
        chosen="Provided a clean doubly linked list paired with a Python dict / hash map. Handled node eviction on capacity overflow and updating head pointers on cache hit. Included tests for zero-capacity and duplicate key updates.",
        rejected="Used a Python list and looped through it to find items. Said it is fast enough.",
        metadata={"role": "Backend Engineer"}
    )

    # Simulate log-probability changes under training
    # Policy model assigns higher probability to chosen vs reference model
    loss_untrained = dpo.compute_dpo_loss(
        logprob_pi_chosen=-2.5, logprob_ref_chosen=-2.5,
        logprob_pi_rejected=-2.5, logprob_ref_rejected=-2.5
    )
    
    loss_trained = dpo.compute_dpo_loss(
        logprob_pi_chosen=-1.2, logprob_ref_chosen=-2.5,
        logprob_pi_rejected=-3.8, logprob_ref_rejected=-2.5
    )

    print("=== DPO Preference Alignment Dataset ===")
    print(f"Total preference pairs: {len(dpo.samples)}")
    print(f"Sample Chosen: {dpo.samples[0]['chosen'][:80]}...")
    print(f"DPO Loss (Initial Uniform): {loss_untrained}")
    print(f"DPO Loss (Optimized Policy): {loss_trained}")
    
    assert loss_trained < loss_untrained
    print("\n[SUCCESS] DPO Alignment Engine verified!")
