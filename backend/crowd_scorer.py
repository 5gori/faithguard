"""
FAITHGUARD — Crowd Risk Scorer (Python)
Lightweight example of density and exit-risk assessment.
"""

from dataclasses import dataclass

@dataclass
class Gathering:
    estimated_attendance: int
    exits: int
    has_child_programme: bool
    notes: str

def score(g: Gathering) -> dict:
    base = min(100, g.estimated_attendance // 20)
    if g.exits < 2:
        base += 15
    if g.has_child_programme:
        base += 5
    level = "LOW" if base < 40 else "MODERATE" if base < 70 else "HIGH"
    return {
        "score": min(base, 95),
        "level": level,
        "recommendation": "Position stewards at exits and maintain clear child-collection point." if level != "LOW" else "Standard steward coverage sufficient."
    }

if __name__ == "__main__":
    print(score(Gathering(800, 2, True, "Sunday service")))
