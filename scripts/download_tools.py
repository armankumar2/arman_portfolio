import os
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse

# List of AI tools to find logos for
AI_TOOLS = [
    "ChatGPT", "Gemini", "Claude", "Perplexity", "Midjourney", "Figma", 
    "Notion AI", "Pinecone", "Runway", "HuggingFace", "LangChain", 
    "Vercel", "Replit", "Synthesia", "DALL-E"
]

# Assets directory
ASSETS_DIR = r"D:\Arman_Projects\arman-ai-portfolio\public\assets\tools"

def download_image(url, tool_name):
    try:
        if not url:
            return False
        
        response = requests.get(url, stream=True, timeout=10)
        if response.status_code == 200:
            # Determine extension
            ext = ".png"
            if "svg" in url.lower():
                ext = ".svg"
            elif "jpg" in url.lower() or "jpeg" in url.lower():
                ext = ".jpg"
            
            filename = f"{tool_name.lower().replace(' ', '_')}{ext}"
            filepath = os.path.join(ASSETS_DIR, filename)
            
            with open(filepath, 'wb') as f:
                for chunk in response.iter_content(1024):
                    f.write(chunk)
            print(f"Successfully downloaded {filename}")
            return True
    except Exception as e:
        print(f"Error downloading {tool_name}: {e}")
    return False

def get_logo_url(tool_name):
    # Simplified: Using a public logo API or static sources as scraping Google/Bing is unreliable
    # For a portfolio, Clearbit or similar services are good, or we can use specific URLs
    
    # Static mapping for reliability
    mapping = {
        "ChatGPT": "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
        "Gemini": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg",
        "Claude": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Anthropic_logo.svg",
        "Perplexity": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Perplexity_AI_logo.svg",
        "Midjourney": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Midjourney_Emblem.png",
        "Figma": "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg",
        "Notion AI": "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png",
        "Pinecone": "https://www.pinecone.io/favicon.ico",
        "Runway": "https://runwayml.com/favicon.ico",
        "HuggingFace": "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",
        "LangChain": "https://python.langchain.com/img/favicon.ico",
        "Vercel": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Vercel_logo_black.svg",
        "Replit": "https://upload.wikimedia.org/wikipedia/commons/7/78/Replit_logo.svg",
        "Synthesia": "https://www.synthesia.io/favicon.ico",
        "DALL-E": "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg"
    }
    
    return mapping.get(tool_name)

def main():
    if not os.path.exists(ASSETS_DIR):
        os.makedirs(ASSETS_DIR)
        print(f"Created directory: {ASSETS_DIR}")

    for tool in AI_TOOLS:
        print(f"Processing {tool}...")
        url = get_logo_url(tool)
        if url:
            download_image(url, tool)
        else:
            print(f"No URL found for {tool}")

if __name__ == "__main__":
    main()
