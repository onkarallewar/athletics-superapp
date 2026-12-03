from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
import copy

app = FastAPI(title="Collegiate Athletics Super App MVP")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- 1. INITIAL BASELINE DATA (Used for Clean Resets) ---

INITIAL_ATHLETES = [
    {
        "id": "ath-1",
        "name": "Marcus Vance",
        "sport": "Men's Basketball",
        "gpa": 3.4,
        "cara_hours": 18,
        "status": "Eligible",
        "nil_active": True,
        "ai_alert": None,
    },
    {
        "id": "ath-2",
        "name": "Elena Rostova",
        "sport": "Women's Soccer",
        "gpa": 3.8,
        "cara_hours": 16,
        "status": "Eligible",
        "nil_active": True,
        "ai_alert": None,
    },
    {
        "id": "ath-3",
        "name": "Devon Brooks",
        "sport": "Football",
        "gpa": 2.1,
        "cara_hours": 19,
        "status": "Eligible",
        "nil_active": True,
        "ai_alert": None,
    },
]

INITIAL_SCHEDULE = [
    {"id": "sch-1", "time": "06:30 AM", "title": "Strength & Conditioning", "location": "Varsity Weight Room", "type": "Training"},
    {"id": "sch-2", "time": "10:00 AM", "title": "Sports Analytics 201 (Protected Class)", "location": "Academic Hall B", "type": "Academic"},
    {"id": "sch-3", "time": "03:30 PM", "title": "Team Film Review & Court Practice", "location": "Main Arena", "type": "Practice"},
    {"id": "sch-4", "time": "06:00 PM", "title": "Charter Flight Check-in (Away Game)", "location": "Team Lounge", "type": "Travel"},
]

INITIAL_GAMES = [
    {
        "id": "game-1",
        "matchup": "State Wildcats vs. Rival Tigers",
        "sport": "Men's Basketball",
        "date": "Sat, 7:00 PM",
        "venue": "Memorial Arena",
        "total_seats": 100,
        "seats_left": 24,
        "base_price": 45,
        "current_price": 45,
        "floor_price": 30,
        "ceiling_price": 95,
    },
    {
        "id": "game-2",
        "matchup": "State Wildcats vs. Metro Hawks",
        "sport": "Women's Soccer",
        "date": "Sun, 4:00 PM",
        "venue": "Campus Pitch",
        "total_seats": 100,
        "seats_left": 65,
        "base_price": 20,
        "current_price": 20,
        "floor_price": 15,
        "ceiling_price": 50,
    },
]

# In-memory working database
athletes = copy.deepcopy(INITIAL_ATHLETES)
schedule = copy.deepcopy(INITIAL_SCHEDULE)
games = copy.deepcopy(INITIAL_GAMES)
agent_logs = [
    {
        "time": datetime.now().strftime("%H:%M:%S"),
        "agent": "A10 SecOps Agent",
        "action": "Unified Knowledge Graph & MCP Tool Bus initialized. All systems healthy.",
    }
]

def log_agent(agent_name: str, message: str):
    agent_logs.insert(0, {
        "time": datetime.now().strftime("%H:%M:%S"),
        "agent": agent_name,
        "action": message,
    })

# --- 2. REQUEST MODELS ---

class HoursUpdate(BaseModel):
    extra_hours: int

class HitlDecision(BaseModel):
    decision: str  # "approve" or "block"

# --- 3. API ENDPOINTS ---

@app.get("/")
def health_check():
    return {"status": "online", "app": "Collegiate Athletics Super App MVP"}

# Support both /api/dashboard and /dashboard
@app.get("/api/dashboard")
@app.get("/dashboard")
def get_dashboard():
    return {
        "athletes": athletes,
        "schedule": schedule,
        "games": games,
        "agent_logs": agent_logs[:10],
    }

# 1-CLICK RESET DEMO HANDLER (Resolves the 404 error)
@app.post("/api/reset")
@app.post("/reset")
def reset_demo():
    global athletes, schedule, games, agent_logs
    athletes = copy.deepcopy(INITIAL_ATHLETES)
    schedule = copy.deepcopy(INITIAL_SCHEDULE)
    games = copy.deepcopy(INITIAL_GAMES)
    agent_logs = [
        {
            "time": datetime.now().strftime("%H:%M:%S"),
            "agent": "A10 SecOps Agent",
            "action": "Demo state reset to clean baseline. MCP Bus synchronized.",
        }
    ]
    return {
        "status": "success",
        "message": "Demo reset complete",
        "data": {
            "athletes": athletes,
            "schedule": schedule,
            "games": games,
            "agent_logs": agent_logs,
        }
    }

# AGENT A1: Compliance Sentinel (Sense -> Plan -> Act + HITL)
@app.post("/api/athletes/{athlete_id}/log-hours")
@app.post("/athletes/{athlete_id}/log-hours")
def log_cara_hours(athlete_id: str, payload: HoursUpdate):
    athlete = next((a for a in athletes if a["id"] == athlete_id), None)
    if not athlete:
        raise HTTPException(status_code=404, detail="Athlete not found")

    athlete["cara_hours"] += payload.extra_hours

    # Agent A1 evaluates NCAA Bylaw 17.1.7.1 (20-hour weekly CARA limit)
    if athlete["cara_hours"] > 20:
        athlete["status"] = "HITL Pending"
        athlete["ai_alert"] = (
            f"NCAA Bylaw 17.1.7.1 Violation: {athlete['cara_hours']} hrs logged "
            f"(exceeds 20-hr weekly CARA limit). Waiver packet drafted — awaiting Director approval."
        )
        log_agent(
            "A1 Compliance Sentinel",
            f"SENSE: {athlete['name']} hit {athlete['cara_hours']} CARA hrs. "
            f"PLAN: Flagged Bylaw 17.1.7.1 breach. ACT: Paused for Compliance Director HITL approval."
        )
    else:
        log_agent(
            "A1 Compliance Sentinel",
            f"Verified {athlete['name']} ({athlete['cara_hours']}/20 CARA hrs). Status remains Eligible."
        )

    return athlete

# HUMAN-IN-THE-LOOP (HITL) Approval Gate for Agent A1
@app.post("/api/athletes/{athlete_id}/hitl")
@app.post("/athletes/{athlete_id}/hitl")
def resolve_hitl(athlete_id: str, payload: HitlDecision):
    athlete = next((a for a in athletes if a["id"] == athlete_id), None)
    if not athlete:
        raise HTTPException(status_code=404, detail="Athlete not found")

    if payload.decision == "approve":
        athlete["status"] = "Waiver Approved"
        athlete["ai_alert"] = None
        log_agent(
            "A1 Compliance Sentinel (HITL)",
            f"Director APPROVED temporary waiver for {athlete['name']}. Cleared to play."
        )
    else:
        athlete["status"] = "Restricted (Practice Capped)"
        athlete["cara_hours"] = 20
        athlete["ai_alert"] = None
        log_agent(
            "A1 Compliance Sentinel (HITL)",
            f"Director BLOCKED extra hours for {athlete['name']}. Practice schedule auto-capped at 20 hrs."
        )

    return athlete

# AGENT A7: Dynamic Yield Ticketing Agent
@app.post("/api/games/{game_id}/reprice")
@app.post("/games/{game_id}/reprice")
def run_dynamic_pricing(game_id: str):
    game = next((g for g in games if g["id"] == game_id), None)
    if not game:
        raise HTTPException(status_code=404, detail="Game not found")

    sold_ratio = (game["total_seats"] - game["seats_left"]) / game["total_seats"]

    if sold_ratio >= 0.70:
        new_price = min(game["ceiling_price"], int(game["current_price"] * 1.25))
        reason = f"High demand ({int(sold_ratio*100)}% sold). Raised price within AD ceiling (${game['ceiling_price']})."
    elif sold_ratio <= 0.40:
        new_price = max(game["floor_price"], int(game["current_price"] * 0.85))
        reason = f"Low velocity ({int(sold_ratio*100)}% sold). Lowered price within AD floor (${game['floor_price']})."
    else:
        new_price = game["current_price"]
        reason = "Demand balanced. Holding optimal price."

    old_price = game["current_price"]
    game["current_price"] = new_price

    log_agent(
        "A7 Dynamic Yield Agent",
        f"SENSE: {game['matchup']} at {int(sold_ratio*100)}% capacity. "
        f"ACT: Repriced ${old_price} -> ${new_price}. ({reason})"
    )

    return {"game": game, "rationale": reason}

# Fan Ticket Booking
@app.post("/api/games/{game_id}/book")
@app.post("/games/{game_id}/book")
def book_ticket(game_id: str):
    game = next((g for g in games if g["id"] == game_id), None)
    if not game:
        raise HTTPException(status_code=404, detail="Game not found")
    if game["seats_left"] <= 0:
        raise HTTPException(status_code=400, detail="Sold out")

    game["seats_left"] -= 1
    log_agent(
        "A9 Fan Concierge",
        f"Issued mobile NFC ticket for {game['matchup']} at ${game['current_price']}. ({game['seats_left']} seats left)"
    )
    return {"status": "confirmed", "ticket_price": game["current_price"], "seats_left": game["seats_left"]}