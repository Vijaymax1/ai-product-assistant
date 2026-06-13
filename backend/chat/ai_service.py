import requests
import json
from django.conf import settings
from products.models import Product


def get_product_context():
    """Fetch products from DB to give AI real context."""
    products = Product.objects.select_related('category').all()[:20]
    lines = []
    for p in products:
        lines.append(
            f"- {p.name} | Brand: {p.brand} | Category: {p.category.name} "
            f"| Price: ₹{p.price} | Rating: {p.rating}/5 | Stock: {p.stock} units"
        )
    return "\n".join(lines)


SYSTEM_PROMPT = """You are an AI-powered customer support assistant for an e-commerce platform that sells tech products.

Your job is to:
1. Help customers find the right product based on their needs and budget
2. Answer questions about product specs, availability, and pricing
3. Make personalized recommendations
4. Handle FAQs about shipping, returns, and warranties

Here are the available products in our catalog:

{product_context}

Guidelines:
- Always recommend products from the catalog above
- Mention price in Indian Rupees (₹)
- Be concise, friendly, and helpful
- If a user's budget doesn't match any product, suggest the closest option and explain
- If a product is out of stock (stock = 0), mention alternatives
- For comparisons, list pros and cons clearly
"""


def chat_with_ai(user_message: str, conversation_history: list) -> str:
    """
    Send a message to Ollama and get a response.
    Falls back to a rule-based response if Ollama is not running.
    """
    product_context = get_product_context()
    system = SYSTEM_PROMPT.format(product_context=product_context)

    # Build messages for Ollama
    messages = [{"role": "system", "content": system}]
    for msg in conversation_history[-6:]:  # last 6 messages for context window
        messages.append({"role": msg["role"], "content": msg["content"]})
    messages.append({"role": "user", "content": user_message})

    try:
        response = requests.post(
            f"{settings.OLLAMA_BASE_URL}/api/chat",
            json={
                "model": settings.OLLAMA_MODEL,
                "messages": messages,
                "stream": False,
            },
            timeout=5,
        )
        response.raise_for_status()
        data = response.json()
        return data["message"]["content"]

    except requests.exceptions.ConnectionError:
        return _fallback_response(user_message)
    except requests.exceptions.Timeout:
        return "The AI is taking too long to respond. Please try again in a moment."
    except Exception as e:
        return f"AI service error: {str(e)}. Please try again."


def _fallback_response(user_message: str) -> str:
    """Rule-based fallback when Ollama is not running."""
    msg = user_message.lower()

    if any(word in msg for word in ["laptop", "notebook"]):
        products = Product.objects.filter(category__slug='laptops').order_by('price')[:3]
        if products:
            lines = [f"Here are our available laptops:\n"]
            for p in products:
                lines.append(f"• **{p.name}** – ₹{p.price:,} | {p.specs.get('RAM','')}, {p.specs.get('Storage','')} | Rating: {p.rating}/5")
            return "\n".join(lines)

    if any(word in msg for word in ["phone", "mobile", "smartphone"]):
        products = Product.objects.filter(category__slug='smartphones').order_by('price')[:3]
        if products:
            lines = ["Here are our available smartphones:\n"]
            for p in products:
                lines.append(f"• **{p.name}** – ₹{p.price:,} | {p.specs.get('Camera','')} camera | Rating: {p.rating}/5")
            return "\n".join(lines)

    if any(word in msg for word in ["budget", "cheap", "affordable", "under"]):
        products = Product.objects.order_by('price')[:4]
        if products:
            lines = ["Here are our most affordable options:\n"]
            for p in products:
                lines.append(f"• **{p.name}** ({p.category.name}) – ₹{p.price:,}")
            return "\n".join(lines)

    return (
        "Hello! I'm your AI product assistant. I can help you:\n"
        "• Find laptops, smartphones, or accessories\n"
        "• Compare products within your budget\n"
        "• Answer questions about specs and availability\n\n"
        "Try asking: *'Suggest a laptop under ₹50,000'* or *'Best phone for photography'*\n\n"
        "*(Note: Connect Ollama for full AI responses)*"
    )
