import os
import requests

# Folder to save logos
SAVE_FOLDER = r"D:\Arman_Projects\arman-ai-portfolio\public\assets\tools"
os.makedirs(SAVE_FOLDER, exist_ok=True)

# Tool name : logo URL
logos = {
    "ChatGPT": "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    "Gemini": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Google-gemini-icon.svg",
    "Claude": "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/claude-color.png",
    "Perplexity": "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/perplexity-color.png",
    "Copilot": "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_Copilot_Icon.svg",
    "Midjourney": "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/midjourney-color.png",
    "Figma": "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg",
    "Notion": "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png",
    "Pinecone": "https://avatars.githubusercontent.com/u/54333248?s=200&v=4",
    "Runway": "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/runway-color.png",
    "HuggingFace": "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",
    "LangChain": "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/langchain-color.png",
    "Vercel": "https://assets.vercel.com/image/upload/front/favicon/vercel/180x180.png",
    "Replit": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Repl.it_logo.svg",
    "Synthesia": "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/dark/synthesia-color.png",
    "DALL-E": "https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg",
    "BeautifulAI": "https://www.beautiful.ai/favicon.ico"
}

# Download Function
def download_logo(name, url):
    try:
        response = requests.get(url, timeout=10)

        if response.status_code == 200:
            # Clean name for filename
            clean_name = name.lower().replace(" ", "_")
            extension = url.split(".")[-1].split("?")[0]

            # Default extension fallback
            if len(extension) > 5 or "/" in extension:
                extension = "png"

            filename = f"{clean_name}.{extension}"
            filepath = os.path.join(SAVE_FOLDER, filename)

            with open(filepath, "wb") as file:
                file.write(response.content)

            print(f"✅ Downloaded: {filename}")

        else:
            print(f"❌ Failed: {name} (Status: {response.status_code})")

    except Exception as e:
        print(f"⚠ Error downloading {name}: {e}")

# Download all logos
for tool_name, tool_url in logos.items():
    download_logo(tool_name, tool_url)

print("\n🎉 All logos downloaded successfully!")
