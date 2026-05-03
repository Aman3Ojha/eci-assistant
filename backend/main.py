from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import feedparser
from datetime import datetime
import os

app = FastAPI()

# Allow CORS for local React testing
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static Knowledge Base (Moved from frontend data.json)
KNOWLEDGE_BASE = {
    "guidelines": {
        "form6": {
            "title": "Voter Registration (Form 6)",
            "description": "Form 6 is used for first-time voters or voters moving to a new constituency.",
            "documents_required": [
                "Passport size photograph",
                "Proof of Age (Birth certificate, PAN, Aadhaar, etc.)",
                "Proof of Residence (Passport, Utility bill, Rent agreement, etc.)"
            ],
            "process": "Submit online via the Voter Helpline App or the National Voters' Service Portal (NVSP)."
        },
        "verification": {
            "title": "Voter Verification",
            "description": "Ensure your name is on the Electoral Roll before polling day.",
            "methods": [
                "Voter Helpline App (Search by Details / EPIC / Barcode)",
                "Electoral Search Portal (electoralsearch.eci.gov.in)",
                "SMS (EPIC <Space> EPIC No to 1950)"
            ]
        },
        "polling_day": {
            "title": "Polling Day Rules",
            "valid_ids": [
                "EPIC (Voter ID Card)",
                "Aadhaar Card",
                "MGNREGA Job Card",
                "Passbooks with photograph issued by Bank/Post Office",
                "Health Insurance Smart Card",
                "Driving License",
                "PAN Card",
                "Smart Card issued by RGI under NPR",
                "Indian Passport",
                "Pension document with photograph",
                "Service Identity Cards with photograph",
                "Official identity cards issued to MPs/MLAs/MLCs",
                "Unique Disability ID (UDID) Card"
            ],
            "evm_vvpat": {
                "title": "EVM & VVPAT Verification",
                "process": "After pressing the button for your candidate on the EVM, the VVPAT machine will print a slip.",
                "rule": "The slip will be visible behind the glass window for exactly 7 seconds before falling into the sealed drop box."
            }
        }
    },
    "myths": [
        {
            "myth": "I can vote with just a voter slip from the local party worker.",
            "fact": "A voter slip is ONLY for locating your polling booth. You MUST carry one of the 12 approved ID documents (like Aadhaar, EPIC, PAN, etc.) to cast your vote."
        },
        {
            "myth": "If I press the NOTA button, it will cancel out the leading candidate.",
            "fact": "NOTA (None of the Above) does not invalidate an election, even if it gets the highest votes. The candidate with the most valid votes wins."
        },
        {
            "myth": "I don't need to register if I already have an Aadhaar card.",
            "fact": "Aadhaar is an ID proof, but you MUST separately register via Form 6 to be on the Electoral Roll to be eligible to vote."
        }
    ]
}

@app.get("/api/journey")
def get_journey():
    return KNOWLEDGE_BASE["guidelines"]

@app.get("/api/mythbuster")
def get_myths():
    return {"myths": KNOWLEDGE_BASE["myths"], "ai_generated": True}

@app.get("/api/updates")
def get_live_updates():
    try:
        # Fetch live news regarding Election Commission of India
        rss_url = "https://news.google.com/rss/search?q=Election+Commission+of+India+OR+Indian+Elections&hl=en-IN&gl=IN&ceid=IN:en"
        feed = feedparser.parse(rss_url)
        
        updates = []
        for entry in feed.entries[:5]:  # Get top 5 news items
            # Parse pubDate loosely or just use it as string
            date_str = entry.published if hasattr(entry, 'published') else datetime.now().strftime("%d %b %Y")
            updates.append({
                "date": date_str,
                "title": entry.title.split(' - ')[0],  # Clean up google news suffix
                "content": "Source: " + (entry.source.title if hasattr(entry, 'source') else "News Source")
            })
            
        if not updates:
            raise Exception("No updates found")
            
        return {"updates": updates, "live": True}
    except Exception as e:
        print(f"Error fetching RSS: {e}")
        # Fallback updates
        return {"updates": [
            {
                "date": datetime.now().strftime("%d %b %Y"),
                "title": "ECI Advisory on Synthetic Media",
                "content": "All AI-generated educational content must be explicitly labeled as 'AI-Generated' to prevent misinformation."
            }
        ], "live": False}

from pydantic import BaseModel
class ChatRequest(BaseModel):
    message: str

@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    user_message = request.message.lower()
    
    # Simple rule-based NLP for demo purposes
    if "register" in user_message or "form 6" in user_message:
        response = "To register as a new voter, you need to fill out Form 6. You can do this online via the Voter Helpline App or the National Voters' Service Portal (NVSP). Make sure you have a passport size photo, proof of age, and proof of residence."
    elif "vvpat" in user_message or "slip" in user_message:
        response = "VVPAT stands for Voter Verifiable Paper Audit Trail. After you press the button on the EVM, a printed slip will be visible behind a glass window for exactly 7 seconds before it falls into a sealed box. This allows you to verify your vote."
    elif "id" in user_message or "document" in user_message or "carry" in user_message:
        response = "You must carry a valid ID to the polling booth. The most common is the EPIC (Voter ID Card), but you can also use Aadhaar, PAN card, Driving License, or a Passport. A simple voter slip is NOT enough."
    elif "polling" in user_message or "pooling" in user_message or "rule" in user_message:
        response = "On polling day, you must carry a valid ID (EPIC, Aadhaar, PAN, etc.) to the booth. Once you vote, remember the 7-second rule: check the VVPAT window to verify your printed slip before it drops into the sealed box."
    elif "nota" in user_message:
        response = "NOTA means 'None of the Above'. You can press this if you don't want to vote for any of the listed candidates. However, it does not invalidate the election; the candidate with the highest valid votes still wins."
    elif "kyc" in user_message or "candidate" in user_message:
        response = "You can check the criminal antecedents, educational qualifications, and assets of your candidates using the official ECI KYC App."
    else:
        response = "I am the Election Process Education Assistant! I can help you with questions about voter registration, polling day rules, required IDs, EVM/VVPAT, and candidate KYC. What would you like to know?"
        
    return {"response": response, "ai_generated": True}

# Mount React App
if os.path.exists("static/assets"):
    app.mount("/assets", StaticFiles(directory="static/assets"), name="assets")

@app.get("/{full_path:path}")
async def serve_react_app(full_path: str):
    if os.path.exists("static/index.html"):
        return FileResponse("static/index.html")
    return {"message": "React app not built yet. Access frontend via Vite dev server on port 5173."}
